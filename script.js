const imageInput = document.getElementById('imageInput');
const fileInput = document.getElementById('fileInput');
const imageList = document.getElementById('imageList');
const fileList = document.getElementById('fileList');
const imgBox = document.getElementById('imgBox');
const docBox = document.getElementById('docBox');

// Upload de imagens e arquivos
imgBox.addEventListener('click', () => imageInput.click());
docBox.addEventListener('click', () => fileInput.click());

let selectedImages = [];
let selectedFiles = [];

imageInput.addEventListener('change', function () {
    selectedImages = Array.from(this.files).map(f => f.name);
    if (selectedImages.length > 0) {
        imgBox.classList.add('has-files');
        imageList.innerHTML = `<i class="fa-solid fa-check"></i> ${selectedImages.length} imagem(ns): ${selectedImages.join(', ')}`;
    } else {
        imgBox.classList.remove('has-files');
        imageList.innerHTML = '';
    }
});

fileInput.addEventListener('change', function () {
    selectedFiles = Array.from(this.files).map(f => f.name);
    if (selectedFiles.length > 0) {
        docBox.classList.add('has-files');
        fileList.innerHTML = `<i class="fa-solid fa-check"></i> ${selectedFiles.length} arquivo(s): ${selectedFiles.join(', ')}`;
    } else {
        docBox.classList.remove('has-files');
        fileList.innerHTML = '';
    }
});

// Preencher exemplo prático no formulário
const fillExampleBtn = document.getElementById('fillExampleBtn');
const clientNameInput = document.getElementById('clientName');
const siteTypeSelect = document.getElementById('siteType');
const observationsTextarea = document.getElementById('observations');

if (fillExampleBtn) {
    fillExampleBtn.addEventListener('click', () => {
        if (!clientNameInput.value.trim()) {
            clientNameInput.value = 'Doce & Sabor';
        }
        if (siteTypeSelect) {
            siteTypeSelect.value = 'Cardápio / Catálogo Online';
        }
        observationsTextarea.value =
            'Quero meu primeiro site para apresentar meus doces e encomendas de Natal.\n' +
            '- Cores: tons escuros elegantes com destaque rosa/roxo ou dourado\n' +
            '- Seções: apresentação, opções/preços, como encomendar e botão para o WhatsApp\n' +
            '- Vou anexar minha logo e fotos dos produtos ao lado.';

        document.getElementById('criar-site').scrollIntoView({ behavior: 'smooth' });
    });
}

// Envio do pedido para o WhatsApp
document.getElementById('orderForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = clientNameInput.value.trim();
    const siteType = siteTypeSelect.value;
    const obs = observationsTextarea.value.trim();

    let msg = `🎄 *NOVO PEDIDO DE SITE - PROMOÇÃO DE NATAL R$ 149,99 (PAGAMENTO ÚNICO)*\n`;
    msg += `_(De R$ 450,00 • Válido até 1 de janeiro de 2027)_\n\n`;
    msg += `👤 *Cliente/Empresa:* ${name}\n`;
    msg += `💻 *Tipo de Site:* ${siteType}\n`;
    msg += `☁️ *Hospedagem:* Vercel (1ª modificação grátis • próximas R$ 49,99)\n`;
    msg += `🕒 *Suporte:* 13:00 às 19:00\n\n`;
    msg += `📝 *Observações:*\n${obs}\n\n`;

    if (selectedImages.length > 0) {
        msg += `🖼️ *Imagens selecionadas:* ${selectedImages.join(', ')}\n`;
    } else {
        msg += `🖼️ *Imagens:* Nenhuma anexada no momento\n`;
    }

    if (selectedFiles.length > 0) {
        msg += `📎 *Arquivos selecionados:* ${selectedFiles.join(', ')}\n`;
    } else {
        msg += `📎 *Arquivos:* Nenhum anexado no momento\n`;
    }

    if (selectedImages.length > 0 || selectedFiles.length > 0) {
        msg += `\n_(Vou enviar as imagens e arquivos logo abaixo aqui na conversa!)_`;
    }

    const phone = '5511976703471';
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

    window.open(whatsappUrl, '_blank');
});

// Acordeão de dúvidas frequentes
document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        item.classList.toggle('open');
    });
});

// Copiar número de suporte
const copyPhoneBtn = document.getElementById('copyPhoneBtn');
if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('11976703471').then(() => {
            const span = copyPhoneBtn.querySelector('span');
            const original = span.textContent;
            span.textContent = 'Copiado!';
            setTimeout(() => {
                span.textContent = original;
            }, 2000);
        });
    });
}

// Barra de progresso de rolagem e animação ao rolar
const scrollProgress = document.getElementById('scrollProgress');
const revealElements = document.querySelectorAll('.reveal');

function updateScrollUI() {
    if (scrollProgress) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;
    }
}

window.addEventListener('scroll', updateScrollUI);
updateScrollUI();

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach((el) => revealObserver.observe(el));