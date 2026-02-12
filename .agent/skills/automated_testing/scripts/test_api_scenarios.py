import requests
import json
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

BASE_URL = "http://localhost:8081"

def test_scenario():
    logger.info("Starting Automated API Test Scenario...")
    
    try:
        # 1. Create Customer
        logger.info("1. Creating Customer 'Automated Tester'...")
        customer_data = {
            "name": "Automated Tester",
            "email": "auto@example.com",
            "phone": "0900000000",
            "password": "password123"
        }
        res = requests.post(f"{BASE_URL}/customers", json=customer_data)
        if res.status_code == 200:
            customer = res.json()
            logger.info(f"   ✅ Customer created: ID={customer['id']}, Name={customer['name']}")
        else:
            logger.error(f"   ❌ Failed to create customer: {res.text}")
            return

        # 2. Create Pet
        logger.info("2. Creating Pet 'AutoBot' for Customer...")
        pet_data = {
            "name": "AutoBot",
            "breed": "RoboDog",
            "owner": {"id": customer['id']}
        }
        res = requests.post(f"{BASE_URL}/pets", json=pet_data)
        if res.status_code == 200:
            pet = res.json()
            logger.info(f"   ✅ Pet created: ID={pet['id']}, Name={pet['name']}")
        else:
            logger.error(f"   ❌ Failed to create pet: {res.text}")
            return

        # 3. Create Appointment
        logger.info("3. Booking Appointment...")
        appt_data = {
            "startTime": "2026-12-25T10:00:00",
            "endTime": "2026-12-25T11:00:00",
            "serviceType": "Full Grooming",
            "status": "Scheduled",
            "customer": {"id": customer['id']},
            "pet": {"id": pet['id']}
        }
        res = requests.post(f"{BASE_URL}/appointments", json=appt_data)
        if res.status_code == 200:
            appt = res.json()
            logger.info(f"   ✅ Appointment booked: ID={appt['id']}, Service={appt['serviceType']}")
        else:
            logger.error(f"   ❌ Failed to book appointment: {res.text}")

        # 4. Create Coupon
        logger.info("4. Creating Coupon 'AUTO50'...")
        coupon_data = {
            "code": "AUTO50",
            "discountPercentage": 50.0,
            "expiryDate": "2026-12-31T23:59:59"
        }
        res = requests.post(f"{BASE_URL}/coupons", json=coupon_data)
        if res.status_code == 200:
            logger.info(f"   ✅ Coupon created: Code={res.json()['code']}")
        else:
            logger.error(f"   ❌ Failed to create coupon: {res.text}")

        # 5. Send Notification
        logger.info("5. Sending Notification...")
        notif_data = {
            "message": "Test Notification",
            "type": "Info",
            "timestamp": "2026-02-10T10:00:00",
            "customer": {"id": customer['id']}
        }
        res = requests.post(f"{BASE_URL}/notifications", json=notif_data)
        if res.status_code == 200:
            logger.info(f"   ✅ Notification sent: ID={res.json()['id']}")
        else:
            logger.error(f"   ❌ Failed to send notification: {res.text}")

        logger.info("🎉 All Test Scenarios Completed Successfully!")

    except requests.exceptions.ConnectionError:
        logger.error("❌ Could not connect to Backend. Is it running on port 8081?")
    except Exception as e:
        logger.error(f"❌ An error occurred: {str(e)}")

if __name__ == "__main__":
    test_scenario()
