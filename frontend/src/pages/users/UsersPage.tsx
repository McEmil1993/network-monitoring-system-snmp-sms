import { useState } from 'react'

import { Box } from '@/components/ui/Box'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { UserDetailsGrid } from '@/features/users/components/UserDetailsGrid'
import { UsersTable } from '@/features/users/components/UsersTable'
import { UsersToolbar } from '@/features/users/components/UsersToolbar'
import { createUser, updateUser } from '@/features/users/services'
import { usePagination } from '@/hooks/usePagination'
import { useModal } from '@/hooks/useModal'
import { getApiErrorMessage } from '@/services/apiClient'
import { USER_PAGE_SIZE } from '@/utils/constants'
import { useUsers } from '@/features/users/hooks/useUsers'
import type { User, UserPayload, UserStatus } from '@/types/global'
import type { UserStatusFilter } from '@/features/users/types'

const initialFormState: UserPayload = {
  employee_id: '',
  first_name: '',
  last_name: '',
  username: '',
  email: '',
  department: '',
  role: 'Analyst',
  status: 'active',
  location: '',
  phone: '',
}

export function UsersPage() {
  const [searchValue, setSearchValue] = useState('')
  const [statusFilter, setStatusFilter] = useState<UserStatusFilter>('all')
  const [pageSize, setPageSize] = useState(USER_PAGE_SIZE)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [formState, setFormState] = useState<UserPayload>(initialFormState)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const detailModal = useModal()
  const formModal = useModal()
  const { users, loading, error, refreshUsers } = useUsers(searchValue, statusFilter)
  const { currentItems, page, setPage, totalPages } = usePagination(users, pageSize)

  function openUserDetails(user: User) {
    setSelectedUser(user)
    detailModal.open()
  }

  function openCreateUser() {
    setEditingUser(null)
    setFormState(initialFormState)
    setSubmitError('')
    formModal.open()
  }

  function openEditUser(user: User) {
    setEditingUser(user)
    setFormState({
      employee_id: user.employee_id,
      first_name: user.first_name,
      last_name: user.last_name,
      username: user.username,
      email: user.email,
      department: user.department,
      role: user.role,
      status: user.status,
      location: user.location,
      phone: user.phone,
    })
    setSubmitError('')
    formModal.open()
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      setIsSubmitting(true)
      setSubmitError('')

      if (editingUser) {
        await updateUser(editingUser.id, formState)
      } else {
        await createUser(formState)
      }

      formModal.close()
      await refreshUsers()
    } catch (submitError) {
      setSubmitError(getApiErrorMessage(submitError))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <Box
        title=""
        action={
          <UsersToolbar
            searchValue={searchValue}
            statusFilter={statusFilter}
            pageSize={pageSize}
            onSearchChange={(value) => {
              setSearchValue(value)
              setPage(1)
            }}
            onStatusFilterChange={(value) => {
              setStatusFilter(value)
              setPage(1)
            }}
            onPageSizeChange={(value) => {
              setPageSize(value)
              setPage(1)
            }}
            onCreateUser={openCreateUser}
          />
        }
      >
        <UsersTable
          users={currentItems}
          loading={loading}
          error={error}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onViewUser={openUserDetails}
          onEditUser={openEditUser}
        />
      </Box>

      <Modal
        open={detailModal.value}
        onClose={detailModal.close}
        title={selectedUser ? `${selectedUser.first_name} ${selectedUser.last_name}` : 'User details'}
        description="User details loaded from the current API-backed users dataset."
        footer={
          <Button variant="secondary" onClick={detailModal.close}>
            Close
          </Button>
        }
      >
        {selectedUser ? <UserDetailsGrid user={selectedUser} /> : null}
      </Modal>

      <Modal
        open={formModal.value}
        onClose={formModal.close}
        title={editingUser ? 'Edit user' : 'Add new user'}
        description={
          editingUser
            ? 'User records are stored in MariaDB through the backend API. Password changes are intentionally excluded from this form.'
            : 'User records are stored in MariaDB through the backend API. New users are created without a password field here and receive the default password ChangeMe@123.'
        }
        footer={
          <>
            <Button variant="secondary" onClick={formModal.close} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button form="user-form" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : editingUser ? 'Save changes' : 'Create user'}
            </Button>
          </>
        }
      >
        <form id="user-form" className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Employee ID"
              value={formState.employee_id}
              onChange={(event) => setFormState((current) => ({ ...current, employee_id: event.target.value }))}
              required
            />
            <Input
              label="Username"
              value={formState.username}
              onChange={(event) => setFormState((current) => ({ ...current, username: event.target.value }))}
              required
            />
            <Input
              label="First Name"
              value={formState.first_name}
              onChange={(event) => setFormState((current) => ({ ...current, first_name: event.target.value }))}
              required
            />
            <Input
              label="Last Name"
              value={formState.last_name}
              onChange={(event) => setFormState((current) => ({ ...current, last_name: event.target.value }))}
              required
            />
            <Input
              label="Email"
              type="email"
              value={formState.email}
              onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
              required
            />
            <Input
              label="Phone"
              value={formState.phone}
              onChange={(event) => setFormState((current) => ({ ...current, phone: event.target.value }))}
              required
            />
            <Input
              label="Department"
              value={formState.department}
              onChange={(event) => setFormState((current) => ({ ...current, department: event.target.value }))}
              required
            />
            <Input
              label="Role"
              value={formState.role}
              onChange={(event) => setFormState((current) => ({ ...current, role: event.target.value }))}
              required
            />
            <Input
              label="Location"
              value={formState.location}
              onChange={(event) => setFormState((current) => ({ ...current, location: event.target.value }))}
              required
            />
            <label className="flex w-full flex-col gap-2">
              <span className="text-sm font-medium tracking-[0.02em] text-[color:var(--color-text-strong)]">
                Status
              </span>
              <select
                value={formState.status}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, status: event.target.value as UserStatus }))
                }
                className="h-10 rounded-md border border-[color:var(--color-line)] bg-white px-3 text-sm text-[color:var(--color-text-strong)] outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
                <option value="locked">Locked</option>
              </select>
            </label>
          </div>

          {submitError ? <p className="text-sm text-[#bf4a4a]">{submitError}</p> : null}
        </form>
      </Modal>
    </div>
  )
}
