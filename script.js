document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const decorationsContainer = document.getElementById('decorations');
    const screenIntro = document.getElementById('screen-intro');
    const screenDate = document.getElementById('screen-date');
    const screenStyle = document.getElementById('screen-style');
    const screenAddons = document.getElementById('screen-addons');
    const screenMusic = document.getElementById('screen-music');
    const screenTime = document.getElementById('screen-time');
    const screenConfirm = document.getElementById('screen-confirm');
    
    const btnOpenEnvelope = document.getElementById('btn-open-envelope');
    const introEnvelope = document.getElementById('intro-envelope');
    const passwordInput = document.getElementById('password-input');
    const passwordError = document.getElementById('password-error');
    const pwdBox = document.getElementById('pwd-box');
    const btnOptionDates = document.querySelectorAll('[data-date]');
    const btnStyleCards = document.querySelectorAll('.style-card');
    
    // Addons Screen elements
    const addonCards = document.querySelectorAll('.addon-card');
    const btnConfirmAddons = document.getElementById('btn-confirm-addons');
    
    // Music Screen elements
    const musicCards = document.querySelectorAll('.music-card');
    const btnConfirmMusic = document.getElementById('btn-confirm-music');

    // Time Screen elements
    const timeCards = document.querySelectorAll('.time-card');
    
    // Confirmation Screen elements
    const hypeSlider = document.getElementById('hype-slider');
    const hypeLabel = document.getElementById('hype-label');
    const btnSendWhatsapp = document.getElementById('btn-send-whatsapp');
    const btnRestart = document.getElementById('btn-restart');
    
    // Back navigation buttons
    const btnBackToIntro = document.getElementById('btn-back-to-intro');
    const btnBackToDate = document.getElementById('btn-back-to-date');
    const btnBackToStyle = document.getElementById('btn-back-to-style');
    const btnBackToAddons = document.getElementById('btn-back-to-addons');
    const btnBackToMusic = document.getElementById('btn-back-to-music');
    
    // Modal elements
    const dateModal = document.getElementById('date-modal');
    const modalErrorMessage = document.getElementById('modal-error-message');
    const btnModalClose = document.getElementById('btn-modal-close');

    // WhatsApp Destination (Hidden from visual layout)
    const WHATSAPP_NUMBER = '5516991122177'; 

    // --- State ---
    let selectedDate = 'Hoje ⚡';
    let selectedStyleKey = 'surpresa';
    let selectedStyleText = 'Surpresa com Emoção 🎁';
    let selectedTime = '20:00';
    let selectedHypeText = 'Super Animada! 😍';

    // Hype Meter range levels
    const hypeLevels = {
        1: 'Tô indo pela comida... 🍔🍕',
        2: 'Vai ser bem legal! 😊',
        3: 'Super Animada! 😍',
        4: 'Contando os minutos! ⏰🔥',
        5: 'Ansiedade nível 1000%! 🚀💥'
    };

    // --- Decorative Floating Background Items ---
    const decorationEmojis = ['❤️', '💖', '✨', '🍟', '☕', '🍷', '🍕', '🍔', '🎸', '⏰', '💫'];
    
    function createDecoration() {
        if (!decorationsContainer) return;
        const decoration = document.createElement('div');
        decoration.classList.add('decoration-item');
        decoration.innerText = decorationEmojis[Math.floor(Math.random() * decorationEmojis.length)];
        
        // Random horizontal position
        decoration.style.left = Math.random() * 100 + 'vw';
        
        // Random duration and delay
        const duration = 10 + Math.random() * 10;
        decoration.style.animationDuration = duration + 's';
        
        decorationsContainer.appendChild(decoration);
        
        // Remove after animation completes
        setTimeout(() => {
            decoration.remove();
        }, duration * 1000);
    }

    // Spawn initial decorations, then spawn every 1.5 seconds
    for (let i = 0; i < 6; i++) {
        setTimeout(createDecoration, Math.random() * 3000);
    }
    setInterval(createDecoration, 1800);

    // --- Celebratory Confetti & Hearts Effect ---
    function triggerConfetti() {
        const emojis = ['🎉', '❤️', '💖', '✨', '🎈', '🍟', '🍷', '🍕', '🎸', '⏰'];
        const colors = ['#ff3366', '#9d4edd', '#25d366', '#ffb703', '#00b4d8'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.classList.add('confetti-particle');
                
                // 50% chance of emoji or colored shape
                if (Math.random() > 0.5) {
                    particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
                    particle.style.fontSize = (16 + Math.random() * 20) + 'px';
                } else {
                    particle.style.width = (8 + Math.random() * 12) + 'px';
                    particle.style.height = (8 + Math.random() * 12) + 'px';
                    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                    particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                }
                
                particle.style.left = (Math.random() * 100) + 'vw';
                particle.style.animationDuration = (2 + Math.random() * 2) + 's';
                
                decorationsContainer.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, 4000);
            }, i * 45); // Staggered delay for cascading effect
        }
    }

    // --- Navigation Helper ---
    function navigateTo(fromScreen, toScreen) {
        fromScreen.classList.remove('active');
        setTimeout(() => {
            toScreen.classList.add('active');
        }, 150); // slight delay for smooth transition
    }

    // --- Step 1: Envelope & Welcome Screen Interaction ---
    let envelopeOpened = false;
    
    function openEnvelopeAndNavigate() {
        if (envelopeOpened) return;
        
        // Validate password
        const passwordValue = passwordInput.value.trim().toLowerCase();
        if (passwordValue !== 'alice') {
            // Show error message
            passwordError.style.display = 'block';
            
            // Add shake animation
            pwdBox.classList.remove('shake');
            // Trigger reflow to restart animation if it was already shaking
            void pwdBox.offsetWidth;
            pwdBox.classList.add('shake');
            
            // Focus and select input for easy correction
            passwordInput.focus();
            passwordInput.select();
            return;
        }
        
        // If password is correct
        envelopeOpened = true;
        passwordError.style.display = 'none';
        
        introEnvelope.classList.add('open');
        
        // Short delay for the envelope flap and letter animation to be seen
        setTimeout(() => {
            navigateTo(screenIntro, screenDate);
        }, 850);
    }

    const sealElement = document.querySelector('.seal');
    const sealIcon = document.querySelector('.seal-icon');

    function updateSealState() {
        if (passwordInput.value.trim().toLowerCase() === 'alice') {
            if (sealElement) sealElement.classList.add('unlocked');
            if (sealIcon) sealIcon.innerText = '🔓';
        } else {
            if (sealElement) sealElement.classList.remove('unlocked');
            if (sealIcon) sealIcon.innerText = '🔒';
        }
    }

    passwordInput.addEventListener('input', updateSealState);

    btnOpenEnvelope.addEventListener('click', openEnvelopeAndNavigate);
    introEnvelope.addEventListener('click', openEnvelopeAndNavigate);

    // Handle Enter key on password input
    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            openEnvelopeAndNavigate();
        }
    });

    // --- Back Navigation ---
    btnBackToIntro.addEventListener('click', () => {
        envelopeOpened = false;
        introEnvelope.classList.remove('open');
        // Clear password on going back to reset the lock screen
        passwordInput.value = '';
        updateSealState();
        passwordError.style.display = 'none';
        navigateTo(screenDate, screenIntro);
    });

    btnBackToDate.addEventListener('click', () => {
        navigateTo(screenStyle, screenDate);
    });

    btnBackToStyle.addEventListener('click', () => {
        navigateTo(screenAddons, screenStyle);
    });

    btnBackToAddons.addEventListener('click', () => {
        navigateTo(screenMusic, screenAddons);
    });

    btnBackToMusic.addEventListener('click', () => {
        navigateTo(screenTime, screenMusic);
    });

    // --- Step 2: Date Selector Logic ---
    const funnyMessages = {
        amanha: [
            "🚨 <strong>ALERTA DO ESPAÇO-TEMPO!</strong><br><br>Fui checar as previsões para amanhã e vi que a gravidade da Terra vai estar 10x mais forte, dificultando levantar do sofá! Por motivos de segurança física, nosso encontro precisa ser HOJE! 🛋️🏋️‍♀️",
            "🚨 <strong>IMPREVISTO HISTÓRICO!</strong><br><br>O calendário oficial do sistema solar foi hackeado por alienígenas e o dia de amanhã foi excluído temporariamente para reparos. Só nos restou o HOJE! Sorte a nossa, né? 😉👽"
        ],
        fds: [
            "🚨 <strong>AVISO DOS MAIAS!</strong><br><br>Uma antiga profecia diz que se esperarmos até o final de semana, a batata frita de todas as hamburguerias perderá 100% da crocância! Não podemos cometer esse sacrilégio. Terá que ser HOJE! 🍟😱",
            "🚨 <strong>ALERTA DE SEGURANÇA!</strong><br><br>Esperar até o fim de semana excede a cota de ansiedade permitida por lei. Para evitar multas emocionais graves de ambas as partes, o sistema agendou automaticamente para HOJE! 📈👮‍♂️"
        ]
    };

    btnOptionDates.forEach(button => {
        button.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-date]');
            const dateChoice = btn.getAttribute('data-date');

            if (dateChoice === 'hoje') {
                selectedDate = 'Hoje ⚡';
                navigateTo(screenDate, screenStyle);
            } else {
                const choices = funnyMessages[dateChoice];
                const randomExcuse = choices[Math.floor(Math.random() * choices.length)];
                modalErrorMessage.innerHTML = randomExcuse;
                
                // Show modal
                dateModal.classList.add('active');
            }
        });
    });

    // Close Modal -> Automatically forces "Hoje" and proceeds
    btnModalClose.addEventListener('click', () => {
        dateModal.classList.remove('active');
        selectedDate = 'Hoje (Ajustado pelo destino!) ❤️';
        
        setTimeout(() => {
            navigateTo(screenDate, screenStyle);
        }, 300);
    });

    // --- Step 3: Style Card Selection ---
    const styleData = {
        aventura: {
            text: 'Aventura Gulosa 🍟',
            whatsappMsg: 'Oi! Aceito o convite para sair HOJE no Modo Aventura Gulosa 🍟!'
        },
        cafe: {
            text: 'Café & Fofocas S.A. ☕',
            whatsappMsg: 'Oi! Aceito sair HOJE no Modo Café e Fofocas S.A. ☕!'
        },
        surpresa: {
            text: 'Surpresa com Emoção 🎁',
            whatsappMsg: 'Oi! Aceito a Surpresa com Emoção HOJE 🎁!'
        }
    };

    btnStyleCards.forEach(card => {
        card.addEventListener('click', () => {
            btnStyleCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            selectedStyleKey = card.getAttribute('data-style');
            const styleObj = styleData[selectedStyleKey];
            selectedStyleText = styleObj.text;

            setTimeout(() => {
                navigateTo(screenStyle, screenAddons);
            }, 300);
        });
    });

    // --- Step 3.5: Addons Multi-Selection ---
    addonCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('selected');
        });
    });

    btnConfirmAddons.addEventListener('click', () => {
        navigateTo(screenAddons, screenMusic);
    });

    // --- Step 3.7: Music Multi-Selection ---
    musicCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('selected');
        });
    });

    btnConfirmMusic.addEventListener('click', () => {
        navigateTo(screenMusic, screenTime);
    });

    // --- Step 3.8: Time Direct Selection ---
    timeCards.forEach(card => {
        card.addEventListener('click', () => {
            timeCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            selectedTime = card.getAttribute('data-time');

            // Compile all selection states and navigate to confirm screen
            compileSelectionsAndConfirm();
        });
    });

    function compileSelectionsAndConfirm() {
        // Gather selected addons
        const selectedAddonTexts = [];
        addonCards.forEach(card => {
            if (card.classList.contains('selected')) {
                const addonKey = card.getAttribute('data-addon');
                if (addonKey === 'vinho') selectedAddonTexts.push('Vinho 🍷');
                if (addonKey === 'lanche') selectedAddonTexts.push('Lanche 🍔');
                if (addonKey === 'pizza') selectedAddonTexts.push('Pizza 🍕');
            }
        });

        // Gather selected music
        const selectedMusicTexts = [];
        const bandNamesMapping = {
            nirvana: 'Nirvana',
            bonjovi: 'Bon Jovi',
            metallica: 'Metallica',
            ironmaiden: 'Iron Maiden',
            skillet: 'Skillet',
            avenged: 'Avenged Sevenfold',
            queen: 'Queen',
            lana: 'Lana Del Rey'
        };
        
        musicCards.forEach(card => {
            if (card.classList.contains('selected')) {
                const musicKey = card.getAttribute('data-music');
                selectedMusicTexts.push(bandNamesMapping[musicKey]);
            }
        });

        // Update confirmation badge for addons
        const badgeAddonsContainer = document.getElementById('badge-addons-container');
        const summaryAddons = document.getElementById('summary-addons');
        
        if (selectedAddonTexts.length > 0) {
            summaryAddons.innerText = `Adicionais: ${selectedAddonTexts.join(', ')}`;
            badgeAddonsContainer.style.display = 'block';
        } else {
            badgeAddonsContainer.style.display = 'none';
        }

        // Update confirmation badge for music
        const badgeMusicContainer = document.getElementById('badge-music-container');
        const summaryMusic = document.getElementById('summary-music');

        if (selectedMusicTexts.length > 0) {
            summaryMusic.innerText = `Som: ${selectedMusicTexts.join(', ')} 🎸`;
            badgeMusicContainer.style.display = 'block';
        } else {
            badgeMusicContainer.style.display = 'none';
        }

        // Format Date/Time Summary
        const summaryDate = document.getElementById('summary-date');
        if (selectedTime === 'A combinar') {
            summaryDate.innerText = 'HOJE (A combinar) 💬';
        } else {
            summaryDate.innerText = `HOJE às ${selectedTime} ⏰`;
        }

        // Reset Hype Meter Slider to default (level 3)
        hypeSlider.value = 3;
        selectedHypeText = hypeLevels[3];
        hypeLabel.innerText = selectedHypeText;

        // Set style summary text
        document.getElementById('summary-style').innerText = selectedStyleText;

        // Trigger celebratory confetti shower
        triggerConfetti();

        // Navigate forward
        navigateTo(screenTime, screenConfirm);
    }

    // --- Hype Slider Interaction ---
    hypeSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        selectedHypeText = hypeLevels[val];
        hypeLabel.innerText = selectedHypeText;
    });

    // --- Step 4: WhatsApp Integration & Reset ---
    btnSendWhatsapp.addEventListener('click', () => {
        let baseMsg = styleData[selectedStyleKey].whatsappMsg;
        
        // Dynamic time formatting for WhatsApp
        let timePart = 'HOJE';
        if (selectedTime === 'A combinar') {
            timePart = 'HOJE (com horário a combinar) 💬';
        } else {
            timePart = `HOJE às ${selectedTime} ⏰`;
        }

        // Replace template placeholder 'HOJE' with detailed date & time
        let messageText = baseMsg.replace('HOJE', timePart);
        
        // Gather selected addons for WhatsApp message
        const selectedAddonTexts = [];
        addonCards.forEach(card => {
            if (card.classList.contains('selected')) {
                const addonKey = card.getAttribute('data-addon');
                if (addonKey === 'vinho') selectedAddonTexts.push('Vinho 🍷');
                if (addonKey === 'lanche') selectedAddonTexts.push('Lanche 🍔');
                if (addonKey === 'pizza') selectedAddonTexts.push('Pizza 🍕');
            }
        });

        if (selectedAddonTexts.length > 0) {
            messageText += ` Com adicionais de: ${selectedAddonTexts.join(', ')}!`;
        }

        // Gather selected music for WhatsApp message
        const selectedMusicTexts = [];
        const bandNamesSimple = {
            nirvana: 'Nirvana',
            bonjovi: 'Bon Jovi',
            metallica: 'Metallica',
            ironmaiden: 'Iron Maiden',
            skillet: 'Skillet',
            avenged: 'Avenged Sevenfold',
            queen: 'Queen',
            lana: 'Lana Del Rey'
        };
        
        musicCards.forEach(card => {
            if (card.classList.contains('selected')) {
                const musicKey = card.getAttribute('data-music');
                selectedMusicTexts.push(bandNamesSimple[musicKey]);
            }
        });

        if (selectedMusicTexts.length > 0) {
            messageText += ` E tocando no som: ${selectedMusicTexts.join(', ')}!`;
        }

        // Append Hype Meter level
        messageText += ` (Nível de animação: ${selectedHypeText})`;

        messageText += ' Já estou escolhendo a roupa! 😉';

        const encodedMessage = encodeURIComponent(messageText);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    });

    btnRestart.addEventListener('click', () => {
        // Reset selections for cleaner retry
        btnStyleCards.forEach(c => c.classList.remove('selected'));
        addonCards.forEach(c => c.classList.remove('selected'));
        musicCards.forEach(c => c.classList.remove('selected'));
        timeCards.forEach(c => c.classList.remove('selected'));
        navigateTo(screenConfirm, screenStyle);
    });
});
