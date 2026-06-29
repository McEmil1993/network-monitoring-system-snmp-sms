from app.poller import PollingService


def main() -> None:
    service = PollingService()
    service.run_forever()


if __name__ == "__main__":
    main()

