/* ==========================================
   TELEGRAM CLONE - SCRIPT.JS
   Full-featured Telegram clone with chat,
   subscription, and real-time simulation
   ========================================== */

// ==========================================
// DATA
// ==========================================
const contacts = [
    {
        id: 1,
        name: "Alisher Navoiy 📚",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alisher",
        online: true,
        verified: true,
        lastSeen: "online",
        messages: [
            { text: "Assalomu alaykum do'stim! 👋", time: "09:00", type: "in", date: "Bugun" },
            { text: "Vaalaykum assalom! Qandaysiz?", time: "09:01", type: "out", date: "Bugun" },
            { text: "Yaxshi rahmat! Yangi loyiha bo'yicha gaplashamizmi?", time: "09:02", type: "in", date: "Bugun" },
            { text: "Albatta, tayyor! Qachon boshlaymiz?", time: "09:03", type: "out", date: "Bugun" },
            { text: "Bugun kechqurun 8 da zoom orqali 💻", time: "09:04", type: "in", date: "Bugun" },
        ],
        unread: 2,
        muted: false,
        lastMsg: "Bugun kechqurun 8 da zoom orqali 💻",
        lastTime: "09:04"
    },
    {
        id: 2,
        name: "Dasturchilar Guruhi",
        avatar: "https://api.dicebear.com/7.x/identicon/svg?seed=devgroup",
        online: false,
        verified: false,
        lastSeen: "47 a'zo",
        isGroup: true,
        messages: [
            { text: "Kim Python biladi? 🐍", time: "08:30", type: "in", sender: "Sardor", date: "Bugun" },
            { text: "Men bilaman! FastAPI bilan ishlayman", time: "08:31", type: "out", date: "Bugun" },
            { text: "Ajoyib! Bizga bir backend kerak", time: "08:32", type: "in", sender: "Sardor", date: "Bugun" },
            { text: "Qachon boshlash mumkin?", time: "08:33", type: "in", sender: "Nodira", date: "Bugun" },
        ],
        unread: 5,
        muted: false,
        lastMsg: "Nodira: Qachon boshlash mumkin?",
        lastTime: "08:33"
    },
    {
        id: 3,
        name: "Telegram News",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=telegram",
        online: false,
        verified: true,
        lastSeen: "kanal",
        isChannel: true,
        messages: [
            { text: "🎉 Telegram 11.0 versiyasi chiqdi!\n\nYangi xususiyatlar:\n✅ AI chatbot\n✅ Yangi dizayn\n✅ Tezkor ishlov berish", time: "10:00", type: "in", date: "Bugun" },
            { text: "📱 Premium foydalanuvchilar uchun maxsus mavzular va stikerlar qo'shildi!", time: "11:30", type: "in", date: "Bugun" },
        ],
        unread: 1,
        muted: true,
        lastMsg: "📱 Premium foydalanuvchilar uchun...",
        lastTime: "11:30"
    },
    {
        id: 4,
        name: "Gulnora ❤️",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=gulnora",
        online: true,
        verified: false,
        lastSeen: "online",
        messages: [
            { text: "Salom! Bugun bo'sh vaqting bormi? 😊", time: "12:00", type: "in", date: "Kecha" },
            { text: "Salom! Ha, kechqurun bo'shaman", time: "12:05", type: "out", date: "Kecha" },
            { text: "Zo'r! Kafega boramizmi? ☕", time: "12:06", type: "in", date: "Kecha" },
            { text: "Albatta! Soat nechida?", time: "12:07", type: "out", date: "Kecha" },
            { text: "6 da bo'ladimi?", time: "12:08", type: "in", date: "Kecha" },
            { text: "Yaxshi, kutaman! 😄", time: "12:09", type: "out", date: "Kecha" },
            { text: "Rasm yubordim, ko'rdingizmi? 📸", time: "14:20", type: "in", date: "Bugun" },
        ],
        unread: 1,
        muted: false,
        lastMsg: "Rasm yubordim, ko'rdingizmi? 📸",
        lastTime: "14:20"
    },
    {
        id: 5,
        name: "Botfather",
        avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=botfather",
        online: false,
        verified: true,
        lastSeen: "bot",
        messages: [
            { text: "I can help you create and manage Telegram bots. 🤖\n\nUse /newbot to create a new bot.", time: "08:00", type: "in", date: "Bugun" },
        ],
        unread: 0,
        muted: false,
        lastMsg: "I can help you create and manage...",
        lastTime: "08:00"
    },
    {
        id: 6,
        name: "Jamshid | Freelancer",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jamshid",
        online: false,
        verified: false,
        lastSeen: "2 soat oldin",
        messages: [
            { text: "Aka, loyihangiz qanday ketayapti?", time: "15:00", type: "in", date: "Kecha" },
            { text: "Yaxshi, deyarli tayyor", time: "15:10", type: "out", date: "Kecha" },
            { text: "Narxini gaplashamizmi?", time: "15:11", type: "in", date: "Kecha" },
        ],
        unread: 0,
        muted: false,
        lastMsg: "Narxini gaplashamizmi?",
        lastTime: "15:11"
    },
    {
        id: 7,
        name: "IT Yangiliklar 🌐",
        avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=itnews",
        online: false,
        verified: true,
        lastSeen: "kanal",
        isChannel: true,
        messages: [
            { text: "🔥 OpenAI yangi model chiqardi!\n\nGPT-5 haqida barcha ma'lumotlar bizda!", time: "16:00", type: "in", date: "Bugun" },
        ],
        unread: 3,
        muted: false,
        lastMsg: "🔥 OpenAI yangi model chiqardi!",
        lastTime: "16:00"
    },
    {
        id: 8,
        name: "Oila Guruhi 👨‍👩‍👧‍👦",
        avatar: "https://api.dicebear.com/7.x/identicon/svg?seed=family",
        online: false,
        verified: false,
        lastSeen: "6 a'zo",
        isGroup: true,
        messages: [
            { text: "Ota: Yakshanba kuni hammamiz yig'ilamiz! 🎉", time: "18:00", type: "in", sender: "Ota", date: "Bugun" },
            { text: "Ona: Palov tayyorlayman 😋", time: "18:05", type: "in", sender: "Ona", date: "Bugun" },
            { text: "Zo'r! Men tortik olib kelaman 🎂", time: "18:10", type: "out", date: "Bugun" },
        ],
        unread: 0,
        muted: false,
        lastMsg: "Zo'r! Men tortik olib kelaman 🎂",
        lastTime: "18:10"
    }
];

const emojis = ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '🥲', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🫢', '🤫', '🤔', '🫡', '🤐', '🤨', '😐', '😑', '😶', '🫥', '😏', '😒', '🙄', '😬', '🤥', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '🥸', '😎', '🤓', '👋', '👍', '👎', '👊', '✊', '🤛', '🤜', '👏', '🙌', '🫶', '👐', '🤲', '🤝', '🙏', '✌️', '🤟', '🤘', '👌', '🤌', '🤏', '👈', '👉', '👆', '👇', '☝️', '✋', '🤚', '🖐️', '🖖', '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❤️‍🔥', '💯', '💢', '💥', '💫', '💦', '💨', '🎉', '🎊', '🎯', '🔥', '⭐', '🌟', '✨', '💪', '🚀', '💻', '📱', '🎮', '🎵', '🎶', '☕', '🍕', '🍔', '🎂'];

const botResponses = [
    "Qiziqarli fikr! 🤔",
    "Rahmat xabaringiz uchun! 😊",
    "Tushundim, davom etamizmi?",
    "Ajoyib! Buni qilishimiz mumkin 💪",
    "Kuting, bir tekshirib ko'ray...",
    "Ha, bu to'g'ri! ✅",
    "Yaxshi fikr, men ham shunday o'ylagan edim",
    "Zo'r! 🎉",
    "Albatta, tayyor!",
    "Bir oz vaqt kerak bo'ladi ⏰",
    "Hozir band emasman, gaplashaveramiz",
    "Bugun juda charchagan edim 😅",
    "Ha ha 😄 kulgili!",
    "Ertaga uchrashganimizda gaplashamiz",
    "Yo'q, boshqa variant bormi?",
    "Qo'shimcha ma'lumot yuborarmisiz?",
    "Bu juda foydali ma'lumot! 📝",
    "OK, tushundim 👍",
];

// ==========================================
// STATE
// ==========================================
let activeChat = null;
let selectedPlan = 'yearly';
let isPremium = false;

// ==========================================
// DOM ELEMENTS
// ==========================================
const splashScreen = document.getElementById('splash-screen');
const welcomeScreen = document.getElementById('welcome-screen');
const startMessagingBtn = document.getElementById('start-messaging-btn');
const langToggle = document.getElementById('lang-toggle');
const qrLoginScreen = document.getElementById('qr-login-screen');
const qrBackBtn = document.getElementById('qr-back-btn');
const phoneLoginBtn = document.getElementById('phone-login-btn');
const phoneLoginScreen = document.getElementById('phone-login-screen');
const phoneBackBtn = document.getElementById('phone-back-btn');
const phoneContinueBtn = document.getElementById('phone-continue-btn');
const backToQrBtn = document.getElementById('back-to-qr-btn');
const countrySelector = document.querySelector('.country-selector');
const countryNameSpan = document.querySelector('.country-name');
const codeField = document.querySelector('.code-field');
const countryModal = document.getElementById('country-modal');
const countryList = document.getElementById('country-list');
const countrySearch = document.getElementById('country-search');
const closeCountryModalBtn = document.getElementById('close-country-modal');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsLinks = document.querySelectorAll('.qr-settings-link');
const app = document.getElementById('app');
const sidebar = document.getElementById('sidebar');
const chatList = document.getElementById('chat-list');
const chatPlaceholder = document.getElementById('chat-placeholder');
const chatView = document.getElementById('chat-view');
const messagesArea = document.getElementById('messages-area');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const voiceBtn = document.getElementById('voice-btn');
const searchInput = document.getElementById('search-input');
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
const backBtn = document.getElementById('back-btn');
const premiumBtn = document.getElementById('premium-btn');
const subscriptionModal = document.getElementById('subscription-modal');
const closeModal = document.getElementById('close-modal');
const subscribeBtn = document.getElementById('subscribe-btn');
const successModal = document.getElementById('success-modal');
const successOk = document.getElementById('success-ok');
const darkModeToggle = document.getElementById('dark-mode-toggle');

let isUzbek = true;

// ==========================================
// COUNTRY DATA
// ==========================================
const countries = [
    { name: 'Andorra', code: '+376' },
    { name: 'United Arab Emirates', code: '+971' },
    { name: 'Afghanistan', code: '+93' },
    { name: 'Antigua & Barbuda', code: '+1268' },
    { name: 'Anguilla', code: '+1264' },
    { name: 'Albania', code: '+355' },
    { name: 'Armenia', code: '+374' },
    { name: 'Angola', code: '+244' },
    { name: 'Argentina', code: '+54' },
    { name: 'American Samoa', code: '+1684' },
    { name: 'Austria', code: '+43' },
    { name: 'Australia', code: '+61' },
    { name: 'Azerbaijan', code: '+994' },
    { name: 'Bosnia & Herzegovina', code: '+387' },
    { name: 'Barbados', code: '+1246' },
    { name: 'Bangladesh', code: '+880' },
    { name: 'Belgium', code: '+32' },
    { name: 'Bulgaria', code: '+359' },
    { name: 'Bahrain', code: '+973' },
    { name: 'Burundi', code: '+257' },
    { name: 'Benin', code: '+229' },
    { name: 'Bermuda', code: '+1441' },
    { name: 'Brunei', code: '+673' },
    { name: 'Bolivia', code: '+591' },
    { name: 'Brazil', code: '+55' },
    { name: 'Bahamas', code: '+1242' },
    { name: 'Bhutan', code: '+975' },
    { name: 'Botswana', code: '+267' },
    { name: 'Belarus', code: '+375' },
    { name: 'Belize', code: '+501' },
    { name: 'Canada', code: '+1' },
    { name: 'Switzerland', code: '+41' },
    { name: 'Cote d\'Ivoire', code: '+225' },
    { name: 'China', code: '+86' },
    { name: 'Colombia', code: '+57' },
    { name: 'Germany', code: '+49' },
    { name: 'France', code: '+33' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'India', code: '+91' },
    { name: 'Italy', code: '+39' },
    { name: 'Japan', code: '+81' },
    { name: 'Kazakhstan', code: '+7' },
    { name: 'Kyrgyzstan', code: '+996' },
    { name: 'Russia', code: '+7' },
    { name: 'Tajikistan', code: '+992' },
    { name: 'Turkmenistan', code: '+993' },
    { name: 'Turkey', code: '+90' },
    { name: 'Ukraine', code: '+380' },
    { name: 'United States', code: '+1' },
    { name: 'Uzbekistan', code: '+998' }
];

// Sort countries alphabetically
countries.sort((a, b) => a.name.localeCompare(b.name));

// ==========================================
// INIT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // After splash screen finishes, show welcome screen
    setTimeout(() => {
        welcomeScreen.style.display = 'flex';
        splashScreen.style.pointerEvents = 'none';
    }, 2800);

    // Load dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }

    // Load premium status
    if (localStorage.getItem('isPremium') === 'true') {
        isPremium = true;
    }

    // Welcome -> QR Login Screen
    startMessagingBtn.addEventListener('click', () => {
        welcomeScreen.style.display = 'none';
        qrLoginScreen.style.display = 'flex';
    });

    // QR Back -> Welcome Screen
    qrBackBtn.addEventListener('click', () => {
        qrLoginScreen.style.display = 'none';
        welcomeScreen.style.display = 'flex';
    });

    // Phone Login Link (on QR Screen) -> Phone Login Screen
    phoneLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        qrLoginScreen.style.display = 'none';
        phoneLoginScreen.style.display = 'flex';
    });

    // Phone Back -> QR Login Screen
    phoneBackBtn.addEventListener('click', () => {
        phoneLoginScreen.style.display = 'none';
        qrLoginScreen.style.display = 'flex';
    });

    // Back to QR Link (on Phone Screen) -> QR Login Screen
    backToQrBtn.addEventListener('click', (e) => {
        e.preventDefault();
        phoneLoginScreen.style.display = 'none';
        qrLoginScreen.style.display = 'flex';
    });

    // Phone Continue -> OTP Screen
    const otpLoginScreen = document.getElementById('otp-login-screen');
    const otpBackBtn = document.getElementById('otp-back-btn');
    const displayPhoneNumber = document.getElementById('display-phone-number');
    const numberField = document.querySelector('.number-field');

    // Format number: +998 94 056 12 32
    function formatPhoneNumberDisplay(code, number) {
        let cleanNumber = number.replace(/\D/g, '');
        // attempt standard format if length is 9 (like UZ)
        if (cleanNumber.length === 9) {
            cleanNumber = cleanNumber.replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4');
        } else if (cleanNumber.length === 10) {
            cleanNumber = cleanNumber.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4');
        }
        return `${code.replace('+', '')} ${cleanNumber}`;
    }

    phoneContinueBtn.addEventListener('click', async () => {
        const inputNum = numberField.value.trim();
        if (inputNum.length > 4) {
            let phoneNumber = codeField.value.trim() + inputNum.replace(/\D/g, '');
            if (!phoneNumber.startsWith('+')) phoneNumber = '+' + phoneNumber;

            // Show loading state
            const originalText = phoneContinueBtn.textContent;
            phoneContinueBtn.textContent = 'Iltimos kuting...';
            phoneContinueBtn.disabled = true;

            try {
                // Call API to send code
                const response = await fetch('/api/auth/send_code', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ phone: phoneNumber })
                });

                const data = await response.json();

                // Silently transition to OTP screen even if API fails (for demo)
                phoneLoginScreen.style.display = 'none';
                displayPhoneNumber.textContent = formatPhoneNumberDisplay(codeField.value, inputNum);
                otpLoginScreen.style.display = 'flex';

                const firstOtp = document.getElementById('otp-1');
                if (firstOtp) firstOtp.focus();
            } catch (err) {
                // For now, let's keep it clean since it's a demo.
                phoneLoginScreen.style.display = 'none';
                displayPhoneNumber.textContent = formatPhoneNumberDisplay(codeField.value, inputNum);
                otpLoginScreen.style.display = 'flex';
                if (document.getElementById('otp-1')) document.getElementById('otp-1').focus();
            } finally {
                phoneContinueBtn.textContent = originalText;
                phoneContinueBtn.disabled = false;
            }
        } else {
            numberField.style.transform = 'translateX(5px)';
            setTimeout(() => numberField.style.transform = 'translateX(-5px)', 50);
            setTimeout(() => numberField.style.transform = 'translateX(5px)', 100);
            setTimeout(() => numberField.style.transform = 'translateX(0)', 150);
        }
    });

    // OTP Back -> Phone Screen
    if (otpBackBtn) {
        otpBackBtn.addEventListener('click', () => {
            otpLoginScreen.style.display = 'none';
            phoneLoginScreen.style.display = 'flex';
        });
    }

    // OTP Input Logic (5 separate boxes)
    const otpInputs = document.querySelectorAll('.otp-box-input');
    const otpContinueBtn = document.getElementById('otp-continue-btn');

    otpInputs.forEach((input, index) => {
        // Handle input typing
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, ''); // numbers only
            if (e.target.value !== '') {
                // Focus next
                if (index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                } else {
                    // Check if all filled, trigger auto submit or let button do it
                    checkOtpCompletion();
                }
            }
        });

        // Handle Backspace
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && e.target.value === '') {
                if (index > 0) {
                    otpInputs[index - 1].focus();
                    otpInputs[index - 1].value = ''; // clear on backspace
                }
            } else if (e.key === 'Enter') {
                checkOtpCompletion(true);
            }
        });

        // Handle Paste
        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pastedData = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').substring(0, 5);
            if (pastedData) {
                for (let i = 0; i < pastedData.length; i++) {
                    if (otpInputs[index + i]) {
                        otpInputs[index + i].value = pastedData[i];
                        if (i === pastedData.length - 1 || index + i === 4) {
                            otpInputs[index + i].focus();
                        }
                    }
                }
                checkOtpCompletion();
            }
        });
    });

    function checkOtpCompletion(forceSubmit = false) {
        const code = Array.from(otpInputs).map(i => i.value).join('');
        if (code.length === 5) {
            submitOtp(code);
        }
    }

    async function submitOtp(code) {
        if (!code) {
            code = Array.from(otpInputs).map(i => i.value).join('');
        }

        if (otpContinueBtn) {
            otpContinueBtn.textContent = 'Tekshirilmoqda...';
            otpContinueBtn.disabled = true;
        }

        try {
            const response = await fetch('/api/auth/verify_code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: code })
            });

            const data = await response.json();

            if (data.success) {
                // Fetch dialogs after successful login
                const dialogsResponse = await fetch('/api/user/dialogs');
                const dialogsData = await dialogsResponse.json();

                if (dialogsData.success) {
                    renderRealDialogs(dialogsData.dialogs);
                }

                otpLoginScreen.style.display = 'none';
                app.style.display = 'flex';

            } else {
                alert('Noto\'g\'ri kod yoki xatolik: ' + data.error);
                // Clear inputs
                otpInputs.forEach(input => input.value = '');
                otpInputs[0].focus();
            }
        } catch (err) {
            alert('Server bilan bog\'lanishda xatolik: ' + err);
        } finally {
            if (otpContinueBtn) {
                otpContinueBtn.textContent = 'Продолжить';
                otpContinueBtn.disabled = false;
            }
        }
    }

    function renderRealDialogs(dialogs) {
        chatList.innerHTML = '';
        dialogs.forEach(dialog => {
            const chatItem = document.createElement('div');
            chatItem.className = 'chat-item';

            // basic initials for avatar
            const initials = dialog.name ? dialog.name.substring(0, 2).toUpperCase() : '?';

            // Format time if available
            let timeStr = '';
            if (dialog.date) {
                const d = new Date(dialog.date);
                timeStr = `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
            }

            chatItem.innerHTML = `
                <div class="chat-avatar" style="background-color: #3390ec;">${initials}</div>
                <div class="chat-details">
                    <div class="chat-header">
                        <h4>${dialog.name} ${dialog.is_channel ? '📢' : ''}</h4>
                        <span class="chat-time">${timeStr}</span>
                    </div>
                    <div class="chat-last-message" style="display: flex; justify-content: space-between;">
                        <span>${dialog.message.substring(0, 40)}${dialog.message.length > 40 ? '...' : ''}</span>
                        ${dialog.unread_count > 0 ? `<span class="unread-badge">${dialog.unread_count}</span>` : ''}
                    </div>
                </div>
            `;
            chatList.appendChild(chatItem);
        });
    }

    if (otpContinueBtn) {
        otpContinueBtn.addEventListener('click', () => {
            const code = Array.from(otpInputs).map(i => i.value).join('');
            if (code.length === 5) {
                submitOtp();
            } else {
                otpInputs.forEach(input => {
                    if (!input.value) {
                        input.style.border = '2px solid #e17076';
                        setTimeout(() => input.style.border = '2px solid transparent', 1000);
                    }
                });
            }
        });
    }

    // ==========================================
    // COUNTRY SELECTION LOGIC
    // ==========================================

    // Render country list
    function renderCountries(list) {
        countryList.innerHTML = '';
        list.forEach(country => {
            const li = document.createElement('li');
            li.className = 'country-item';
            li.innerHTML = `
                <span class="country-item-name">${country.name}</span>
                <span class="country-item-code">${country.code}</span>
            `;

            // Handle selection
            li.addEventListener('click', () => {
                countryNameSpan.textContent = country.name;
                codeField.value = country.code.replace('+', '');
                closeCountryModal();
                // Optional: trigger input event if needed by other logic
                codeField.dispatchEvent(new Event('input'));
            });

            countryList.appendChild(li);
        });
    }

    // Open modal
    countrySelector.addEventListener('click', () => {
        countryModal.style.display = 'flex';
        // Small delay to allow display flex to apply before opacity transition
        setTimeout(() => {
            countryModal.classList.add('active');
            countrySearch.focus();
        }, 10);
        renderCountries(countries);
        countrySearch.value = '';
    });

    // Close modal function
    function closeCountryModal() {
        countryModal.classList.remove('active');
        setTimeout(() => {
            countryModal.style.display = 'none';
        }, 200); // Wait for transition
    }

    // Close buttons/events
    closeCountryModalBtn.addEventListener('click', closeCountryModal);

    // Close on clicking outside
    countryModal.addEventListener('click', (e) => {
        if (e.target === countryModal) {
            closeCountryModal();
        }
    });

    // Search functionality
    countrySearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = countries.filter(country =>
            country.name.toLowerCase().includes(query) ||
            country.code.includes(query)
        );
        renderCountries(filtered);
    });

    // Code input auto-update country name
    codeField.addEventListener('input', (e) => {
        let val = '+' + e.target.value.replace(/\D/g, ''); // Ensure only numbers and leading +

        // Handle case where input is empty
        if (val === '+') {
            countryNameSpan.textContent = 'Invalid Country Code';
            return;
        }

        const exactMatch = countries.find(c => c.code === val);
        if (exactMatch) {
            countryNameSpan.textContent = exactMatch.name;
        } else {
            // Check for partial matches or default to unknown
            countryNameSpan.textContent = 'Unknown/Invalid code';

            // For countries with shared codes (like +1 or +7), we might keep the current if it matches
            const potentialMatches = countries.filter(c => c.code === val);
            if (potentialMatches.length > 0) {
                // Try to keep currently selected if valid for this code, else pick first
                const currentName = countryNameSpan.textContent;
                const isStillValid = potentialMatches.some(c => c.name === currentName);
                if (!isStillValid) {
                    countryNameSpan.textContent = potentialMatches[0].name;
                } else {
                    countryNameSpan.textContent = currentName;
                }
            }
        }
    });

    // ==========================================
    // SETTINGS MODAL LOGIC
    // ==========================================

    // Open settings modal
    settingsLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            settingsModal.style.display = 'flex';
            setTimeout(() => {
                settingsModal.classList.add('active');
            }, 10);
        });
    });

    // Close settings modal function
    function closeSettingsModal() {
        settingsModal.classList.remove('active');
        setTimeout(() => {
            settingsModal.style.display = 'none';
        }, 200);
    }

    // Close buttons/events
    closeSettingsBtn.addEventListener('click', closeSettingsModal);

    // Close on clicking outside
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            closeSettingsModal();
        }
    });
    // Settings: Auto Update Toggle Logic
    const autoUpdateToggle = document.getElementById('auto-update-toggle');
    const autoUpdateSubtext = document.getElementById('auto-update-subtext');
    const extraUpdateOptions = document.getElementById('extra-update-options');
    let updateCheckTimeout;

    if (autoUpdateToggle) {
        autoUpdateToggle.addEventListener('change', (e) => {
            clearTimeout(updateCheckTimeout);
            if (e.target.checked) {
                // When checked, show extra options and change subtext
                extraUpdateOptions.style.display = 'block';
                autoUpdateSubtext.textContent = 'Проверка обновлений...';

                // Simulate a fast check (1 second) then show latest version
                updateCheckTimeout = setTimeout(() => {
                    if (e.target.checked) {
                        autoUpdateSubtext.textContent = 'Установлена последняя версия';
                    }
                }, 1000);
            } else {
                // When unchecked, hide extra options and revert subtext
                extraUpdateOptions.style.display = 'none';
                autoUpdateSubtext.textContent = 'Версия 4.9.9 x64';
            }
        });

        // Initial state check
        if (!autoUpdateToggle.checked) {
            autoUpdateSubtext.textContent = 'Версия 4.9.9 x64';
        } else {
            extraUpdateOptions.style.display = 'block';
            autoUpdateSubtext.textContent = 'Установлена последняя версия';
        }
    }

    // Settings: Language Row
    const langRow = document.querySelectorAll('.settings-row')[0];
    const langValue = langRow.querySelector('.settings-value');
    langRow.style.cursor = 'pointer';
    langRow.addEventListener('click', () => {
        if (langValue.textContent === 'Русский') {
            langValue.textContent = 'English';
        } else {
            langValue.textContent = 'Русский';
        }
        // This acts as a visual toggle as requested by user. 
        // Actual app translation logic would go here if full translation is needed.
    });

    // Settings: Scale Slider
    const scaleSlider = document.querySelector('.scale-slider');
    const scaleValue = document.querySelector('.scale-value');
    scaleSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        scaleValue.textContent = `${val}%`;
        // Apply scaling to the body using CSS zoom
        document.body.style.setProperty('--app-scale', val / 100);
    });

    // Settings: Theme Selection
    const themeBoxes = document.querySelectorAll('.theme-box');
    themeBoxes.forEach(box => {
        box.addEventListener('click', () => {
            themeBoxes.forEach(b => b.classList.remove('active'));
            box.classList.add('active');

            const themeName = box.querySelector('span').textContent.toLowerCase();
            if (themeName === 'классика' || themeName === 'дневная') {
                document.body.classList.remove('dark-mode');
            } else {
                // 'цветная' or 'ночная'
                document.body.classList.add('dark-mode');
            }
        });
    });

    // Settings: Accent Colors
    const colorCircles = document.querySelectorAll('.color-circle:not(.custom-color)');
    colorCircles.forEach(circle => {
        circle.addEventListener('click', () => {
            const color = circle.style.backgroundColor;
            // Apply this color as the primary color 
            document.documentElement.style.setProperty('--primary-color', color);
            // Also override the --accent variable for buttons/icons
            document.documentElement.style.setProperty('--accent', color);

            // Visual update for the selected circle
            colorCircles.forEach(c => c.style.border = 'none');
            circle.style.border = '2px solid white';
            circle.style.boxShadow = `0 0 0 2px ${color}`;
        });
    });

    // Welcome Screen Language toggle
    langToggle.addEventListener('click', (e) => {
        e.preventDefault();
        isUzbek = !isUzbek;
        const title = document.querySelector('.welcome-title');
        const desc = document.querySelector('.welcome-desc');
        if (isUzbek) {
            title.textContent = 'Telegram Desktop';
            desc.innerHTML = "Добро пожаловать в Telegram для ПК.<br>Быстрый и безопасный официальный клиент.";
            startMessagingBtn.textContent = 'Начать общение';
            langToggle.textContent = 'Continue in English';
        } else {
            title.textContent = 'Telegram Desktop';
            desc.innerHTML = "Welcome to the official Telegram Desktop app.<br>It's fast and secure.";
            startMessagingBtn.textContent = 'Start Messaging';
            langToggle.textContent = "Продолжить на русском";
        }
    });

    renderChatList(contacts);
    setupEventListeners();
});

// ==========================================
// RENDER CHAT LIST
// ==========================================
function renderChatList(chats) {
    chatList.innerHTML = '';
    chats.forEach(chat => {
        const item = document.createElement('div');
        item.className = `chat-item ripple${chat.muted ? ' chat-item-muted' : ''}${activeChat && activeChat.id === chat.id ? ' active' : ''}`;
        item.dataset.chatId = chat.id;

        const verifiedIcon = chat.verified ? '<span class="verified"><i class="fas fa-check-circle"></i></span>' : '';
        const premiumBadge = isPremium && chat.id === 1 ? '<span class="premium-badge"><i class="fas fa-crown"></i> Premium</span>' : '';
        const onlineIndicator = chat.online ? '<div class="online-indicator"></div>' : '';
        const unreadBadge = chat.unread > 0 ? `<div class="chat-unread">${chat.unread}</div>` : '';

        item.innerHTML = `
            <div class="chat-item-avatar">
                <img src="${chat.avatar}" alt="${chat.name}">
                ${onlineIndicator}
            </div>
            <div class="chat-item-content">
                <div class="chat-item-top">
                    <span class="chat-item-name">${chat.name} ${verifiedIcon} ${premiumBadge}</span>
                    <span class="chat-item-time">${chat.lastTime}</span>
                </div>
                <div class="chat-item-bottom">
                    <span class="chat-item-msg">${chat.lastMsg}</span>
                    ${unreadBadge}
                </div>
            </div>
        `;

        item.addEventListener('click', () => openChat(chat));
        chatList.appendChild(item);
    });
}

// ==========================================
// OPEN CHAT
// ==========================================
function openChat(chat) {
    activeChat = chat;
    chat.unread = 0;

    // Update sidebar active state
    renderChatList(contacts);

    // Show chat view
    chatPlaceholder.style.display = 'none';
    chatView.style.display = 'flex';

    // Set header info
    document.getElementById('chat-avatar-img').src = chat.avatar;
    document.getElementById('chat-name').textContent = chat.name;

    const statusEl = document.getElementById('chat-status');
    statusEl.textContent = chat.lastSeen;
    statusEl.className = chat.online ? 'online' : '';

    const onlineDot = document.getElementById('online-dot');
    onlineDot.className = chat.online ? 'online-dot active' : 'online-dot';

    // Render messages
    renderMessages(chat.messages);

    // Mobile: hide sidebar
    if (window.innerWidth <= 768) {
        sidebar.classList.add('hidden');
    }

    // Focus input
    messageInput.focus();
}

// ==========================================
// RENDER MESSAGES
// ==========================================
function renderMessages(messages) {
    messagesArea.innerHTML = '';
    let currentDate = '';

    messages.forEach(msg => {
        // Date divider
        if (msg.date && msg.date !== currentDate) {
            currentDate = msg.date;
            const divider = document.createElement('div');
            divider.className = 'date-divider';
            divider.innerHTML = `<span>${msg.date}</span>`;
            messagesArea.appendChild(divider);
        }

        const wrapper = document.createElement('div');
        wrapper.className = `message-wrapper ${msg.type}`;

        const senderLine = msg.sender ? `<div style="font-size:12px;font-weight:600;color:var(--accent);margin-bottom:2px;">${msg.sender}</div>` : '';
        const checkmark = msg.type === 'out' ? '<span class="message-check"><i class="fas fa-check-double"></i></span>' : '';

        wrapper.innerHTML = `
            <div class="message-bubble">
                ${senderLine}
                <div class="message-text">${msg.text}</div>
                <div class="message-meta">
                    <span class="message-time">${msg.time}</span>
                    ${checkmark}
                </div>
            </div>
        `;

        messagesArea.appendChild(wrapper);
    });

    // Scroll to bottom
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// ==========================================
// SEND MESSAGE
// ==========================================
function sendMessage() {
    const text = messageInput.value.trim();
    if (!text || !activeChat) return;

    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    const msg = {
        text: text,
        time: time,
        type: 'out',
        date: 'Bugun'
    };

    activeChat.messages.push(msg);
    activeChat.lastMsg = text.substring(0, 40) + (text.length > 40 ? '...' : '');
    activeChat.lastTime = time;

    renderMessages(activeChat.messages);
    renderChatList(contacts);

    messageInput.value = '';
    messageInput.style.height = 'auto';
    updateSendButton();

    // Simulate bot response
    if (!activeChat.isChannel) {
        simulateResponse(activeChat);
    }
}

// ==========================================
// SIMULATE RESPONSE
// ==========================================
function simulateResponse(chat) {
    // Show typing indicator
    const statusEl = document.getElementById('chat-status');
    const origStatus = statusEl.textContent;
    statusEl.innerHTML = '<span style="color:var(--accent)">yozmoqda...</span>';

    setTimeout(() => {
        const now = new Date();
        const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

        const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];

        const msg = {
            text: randomResponse,
            time: time,
            type: 'in',
            date: 'Bugun',
            sender: chat.isGroup ? ['Sardor', 'Nodira', 'Bekzod'][Math.floor(Math.random() * 3)] : undefined
        };

        chat.messages.push(msg);
        chat.lastMsg = randomResponse.substring(0, 40);
        chat.lastTime = time;

        if (activeChat && activeChat.id === chat.id) {
            renderMessages(chat.messages);
        }
        renderChatList(contacts);

        statusEl.textContent = origStatus;
    }, 1500 + Math.random() * 2000);
}

// ==========================================
// UPDATE SEND BUTTON
// ==========================================
function updateSendButton() {
    const hasText = messageInput.value.trim().length > 0;
    sendBtn.classList.toggle('active', hasText);
    voiceBtn.classList.toggle('hidden', hasText);
}

// ==========================================
// EVENT LISTENERS
// ==========================================
function setupEventListeners() {
    // Send message
    sendBtn.addEventListener('click', sendMessage);

    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    messageInput.addEventListener('input', () => {
        updateSendButton();
        // Auto-resize textarea
        messageInput.style.height = 'auto';
        messageInput.style.height = Math.min(messageInput.scrollHeight, 150) + 'px';
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = contacts.filter(c =>
            c.name.toLowerCase().includes(query) ||
            c.lastMsg.toLowerCase().includes(query)
        );
        renderChatList(filtered);
    });

    // Menu toggle
    menuBtn.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'none' ? 'block' : 'none';
    });

    // Close nav on click outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            navMenu.style.display = 'none';
        }
    });

    // Back button (mobile)
    backBtn.addEventListener('click', () => {
        sidebar.classList.remove('hidden');
        chatView.style.display = 'none';
        chatPlaceholder.style.display = 'flex';
        activeChat = null;
    });

    // Dark mode toggle
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        navMenu.style.display = 'none';
    });

    // Premium button
    premiumBtn.addEventListener('click', () => {
        navMenu.style.display = 'none';
        subscriptionModal.style.display = 'flex';
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        subscriptionModal.style.display = 'none';
    });

    subscriptionModal.addEventListener('click', (e) => {
        if (e.target === subscriptionModal) {
            subscriptionModal.style.display = 'none';
        }
    });

    // Pricing card selection
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.pricing-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedPlan = card.dataset.plan;
        });
    });

    // Subscribe
    subscribeBtn.addEventListener('click', () => {
        subscriptionModal.style.display = 'none';
        successModal.style.display = 'flex';
        isPremium = true;
        localStorage.setItem('isPremium', 'true');
        renderChatList(contacts);
    });

    // Success OK
    successOk.addEventListener('click', () => {
        successModal.style.display = 'none';
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            subscriptionModal.style.display = 'none';
            successModal.style.display = 'none';
            navMenu.style.display = 'none';
        }
    });

    // Language row click
    const languageRow = document.getElementById('language-row');
    const languageModal = document.getElementById('language-modal');
    const languageSearch = document.getElementById('language-search');
    const languageOkBtn = document.getElementById('language-ok-btn');
    const currentLangText = document.getElementById('current-language');
    const languageItems = document.querySelectorAll('.language-item');

    if (languageRow) {
        languageRow.addEventListener('click', () => {
            languageModal.style.display = 'flex';
        });
    }

    // Language selection
    languageItems.forEach(item => {
        item.addEventListener('click', () => {
            languageItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            item.querySelector('input[type="radio"]').checked = true;

            // Clean active state for circles in radio buttons
            languageItems.forEach(i => {
                const radioBtn = i.querySelector('.radio-btn');
                radioBtn.innerHTML = '';
            });
            const selectedRadio = item.querySelector('.radio-btn');
            selectedRadio.innerHTML = '<div class="radio-inner"></div>';
        });
    });

    // Language search
    if (languageSearch) {
        languageSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            languageItems.forEach(item => {
                const name = item.querySelector('.lang-name').textContent.toLowerCase();
                const sub = item.querySelector('.lang-sub').textContent.toLowerCase();
                if (name.includes(query) || sub.includes(query)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // Language OK
    if (languageOkBtn) {
        languageOkBtn.addEventListener('click', () => {
            const selected = document.querySelector('.language-item.active .lang-name');
            if (selected && currentLangText) {
                currentLangText.textContent = selected.textContent;
            }
            languageModal.style.display = 'none';
        });
    }

    // Close on click outside
    languageModal.addEventListener('click', (e) => {
        if (e.target === languageModal) {
            languageModal.style.display = 'none';
        }
    });

    // Window resize handling
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('hidden');
        }
    });
}

// Initialize all event listeners
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});
