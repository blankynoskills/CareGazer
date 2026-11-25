import requests

BOT_TOKEN = "9201467026:AAEyD9FuIr63C38cPkFTvFrEl2QDuPzR_N8"
CHAT_ID = "1617744986"

def send_telegram_message(text):
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    payload = {
        "chat_id": CHAT_ID,
        "text": f"🚨 Patient Alert: {text}"
    }
    try:
        response = requests.post(url, json=payload, timeout=5)
        response.raise_for_status()
        print("Message sent successfully!")
    except requests.exceptions.RequestException as e:
        print(f"Failed to send message: {e}")

# Test it
send_telegram_message("I want water")