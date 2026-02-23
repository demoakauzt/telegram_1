"""
Telegram Clone - Backend Server
Flask-based backend with subscription management
"""

from flask import Flask, render_template, jsonify, request, send_from_directory
from datetime import datetime
import json
import os

app = Flask(__name__, static_folder='.', template_folder='.')

# ==========================================
# In-memory database (for demo purposes)
# ==========================================
users_db = {}
subscriptions_db = {}

SUBSCRIPTION_PLANS = {
    "monthly": {
        "name": "Oylik Premium",
        "price": 4.99,
        "currency": "USD",
        "duration_days": 30,
        "features": [
            "4GB gacha fayl yuklash",
            "Tezkor yuklab olish",
            "Ovozli xabarlar",
            "Premium stikerlar",
            "Maxsus mavzular",
            "Reklamasiz"
        ]
    },
    "yearly": {
        "name": "Yillik Premium",
        "price": 29.99,
        "currency": "USD",
        "duration_days": 365,
        "features": [
            "4GB gacha fayl yuklash",
            "Tezkor yuklab olish",
            "Ovozli xabarlar",
            "Premium stikerlar",
            "Maxsus mavzular",
            "Reklamasiz",
            "50% tejash!"
        ]
    }
}


# ==========================================
# Routes
# ==========================================

@app.route('/')
def index():
    """Serve the main page"""
    return send_from_directory('.', 'index.html')


@app.route('/style.css')
def serve_css():
    """Serve CSS file"""
    return send_from_directory('.', 'style.css')


@app.route('/script.js')
def serve_js():
    """Serve JavaScript file"""
    return send_from_directory('.', 'script.js')


# ==========================================
# API Routes - Telegram Authentication
# ==========================================
import asyncio
from telethon import TelegramClient

# These should ideally be environment variables, hardcoded for demonstration
# User must provide these or they need to be entered via UI, for now we will hardcode a dummy or expect them to be set.
# IMPORTANT: Put the real API ID and HASH here.
API_ID = 26523164  # Replace with actual API ID
API_HASH = '1f1cdbae365a6e8dfde56d81bfca6298'  # Replace with actual API HASH

# We need a global event loop for Telethon in Flask
loop = asyncio.get_event_loop()
client = TelegramClient('anon', API_ID, API_HASH, loop=loop)

phone_number_cache = {}
phone_code_hash_cache = {}

async def _send_code(phone):
    await client.connect()
    result = await client.send_code_request(phone)
    return result

@app.route('/api/auth/send_code', methods=['POST'])
def api_send_code():
    data = request.get_json()
    phone = data.get('phone')
    if not phone:
        return jsonify({"success": False, "error": "Phone number required"}), 400
    
    try:
        result = loop.run_until_complete(_send_code(phone))
        phone_code_hash_cache[phone] = result.phone_code_hash
        phone_number_cache['current'] = phone
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

async def _verify_code(phone, code, phone_code_hash):
    await client.connect()
    result = await client.sign_in(phone, code, phone_code_hash=phone_code_hash)
    return result

@app.route('/api/auth/verify_code', methods=['POST'])
def api_verify_code():
    data = request.get_json()
    code = data.get('code')
    phone = phone_number_cache.get('current')
    phone_code_hash = phone_code_hash_cache.get(phone)
    
    if not phone or not phone_code_hash or not code:
        return jsonify({"success": False, "error": "Invalid request or missing data"}), 400
        
    try:
        user = loop.run_until_complete(_verify_code(phone, code, phone_code_hash))
        return jsonify({
            "success": True, 
            "user": {
                "id": user.id,
                "first_name": user.first_name,
                "username": user.username
            }
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

async def _get_dialogs():
    await client.connect()
    dialogs = await client.get_dialogs(limit=20)
    result = []
    for d in dialogs:
        result.append({
            "id": d.id,
            "name": d.name,
            "is_group": d.is_group,
            "is_channel": d.is_channel,
            "unread_count": d.unread_count,
            "message": d.message.text if d.message else "",
            "date": d.message.date.isoformat() if d.message and d.message.date else None
        })
    return result

@app.route('/api/user/dialogs', methods=['GET'])
def api_get_dialogs():
    try:
        dialogs = loop.run_until_complete(_get_dialogs())
        return jsonify({"success": True, "dialogs": dialogs})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

# ==========================================
# API Routes - Subscriptions (Mock)
# ==========================================

@app.route('/api/plans', methods=['GET'])
def get_plans():
    """Get available subscription plans"""
    return jsonify({
        "success": True,
        "plans": SUBSCRIPTION_PLANS
    })


@app.route('/api/subscribe', methods=['POST'])
def subscribe():
    """Subscribe to a premium plan"""
    data = request.get_json()

    if not data:
        return jsonify({"success": False, "error": "Ma'lumot yuborilmadi"}), 400

    plan_type = data.get('plan', 'yearly')
    user_id = data.get('user_id', 'default_user')
    username = data.get('username', "Do'stim")

    if plan_type not in SUBSCRIPTION_PLANS:
        return jsonify({"success": False, "error": "Noto'g'ri tarif"}), 400

    plan = SUBSCRIPTION_PLANS[plan_type]
    now = datetime.now()

    subscription = {
        "user_id": user_id,
        "username": username,
        "plan": plan_type,
        "plan_name": plan["name"],
        "price": plan["price"],
        "currency": plan["currency"],
        "features": plan["features"],
        "start_date": now.isoformat(),
        "status": "active",
        "is_premium": True
    }

    subscriptions_db[user_id] = subscription

    # Save to file
    save_subscriptions()

    return jsonify({
        "success": True,
        "message": f"Tabriklaymiz! Siz {plan['name']} tarifiga obuna bo'ldingiz!",
        "subscription": subscription
    })


@app.route('/api/subscription/<user_id>', methods=['GET'])
def get_subscription(user_id):
    """Get user subscription status"""
    subscription = subscriptions_db.get(user_id)

    if subscription:
        return jsonify({
            "success": True,
            "is_premium": True,
            "subscription": subscription
        })
    else:
        return jsonify({
            "success": True,
            "is_premium": False,
            "subscription": None
        })


@app.route('/api/unsubscribe', methods=['POST'])
def unsubscribe():
    """Cancel subscription"""
    data = request.get_json()
    user_id = data.get('user_id', 'default_user')

    if user_id in subscriptions_db:
        subscriptions_db[user_id]["status"] = "cancelled"
        subscriptions_db[user_id]["is_premium"] = False
        save_subscriptions()
        return jsonify({
            "success": True,
            "message": "Obuna bekor qilindi"
        })
    else:
        return jsonify({
            "success": False,
            "error": "Obuna topilmadi"
        }), 404


@app.route('/api/subscribers', methods=['GET'])
def get_subscribers():
    """Get list of all subscribers (admin)"""
    return jsonify({
        "success": True,
        "total": len(subscriptions_db),
        "subscribers": list(subscriptions_db.values())
    })


@app.route('/api/messages', methods=['POST'])
def save_message():
    """Save a message to the server"""
    data = request.get_json()

    if not data:
        return jsonify({"success": False, "error": "Ma'lumot yuborilmadi"}), 400

    message = {
        "chat_id": data.get("chat_id"),
        "text": data.get("text", ""),
        "sender": data.get("sender", "user"),
        "timestamp": datetime.now().isoformat(),
        "type": data.get("type", "text")
    }

    return jsonify({
        "success": True,
        "message": message
    })


@app.route('/api/status', methods=['GET'])
def server_status():
    """Check server status"""
    return jsonify({
        "success": True,
        "status": "running",
        "version": "1.0.0",
        "name": "Telegram Clone",
        "timestamp": datetime.now().isoformat(),
        "subscribers_count": len(subscriptions_db)
    })


# ==========================================
# Helper Functions
# ==========================================

def save_subscriptions():
    """Save subscriptions to a JSON file"""
    try:
        with open('subscriptions.json', 'w', encoding='utf-8') as f:
            json.dump(subscriptions_db, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"Xatolik: {e}")


def load_subscriptions():
    """Load subscriptions from JSON file"""
    global subscriptions_db
    try:
        if os.path.exists('subscriptions.json'):
            with open('subscriptions.json', 'r', encoding='utf-8') as f:
                subscriptions_db = json.load(f)
    except Exception as e:
        print(f"Xatolik: {e}")


# ==========================================
# Main
# ==========================================

if __name__ == '__main__':
    load_subscriptions()
    print("=" * 50)
    print("🚀 Telegram Clone Server ishga tushdi!")
    print("=" * 50)
    print(f"📡 Server: http://localhost:5000")
    print(f"📱 Brauzerda oching: http://localhost:5000")
    print("=" * 50)
    app.run(debug=True, host='0.0.0.0', port=5000)