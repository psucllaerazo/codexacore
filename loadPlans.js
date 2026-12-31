const plansGrid = document.getElementById('plans-grid');

// Cambia este número por el WhatsApp real de Codexa.
// Formato: código de país + número, sin +, espacios ni guiones.
const whatsappNumber = '51986156418';

async function loadPlans() {
    if (!plansGrid) return;

    try {
        const response = await fetch('/planes.json');
        console.log(response)

        if (!response.ok) {
            throw new Error('No se pudo cargar el archivo planes.json');
        }

        const plans = await response.json();
        console.log("response", plans)

        plansGrid.innerHTML = plans.map((plan) => createPlanCard(plan)).join('');
        setupPlanSelection();
        setupPlanWhatsappButtons();

    } catch (error) {
        console.error('Error cargando los planes:', error);

        plansGrid.innerHTML = `
            <div class="col-span-full text-center text-on-surface-variant">
                No se pudieron cargar los planes en este momento.
            </div>
        `;
    }
}

function createPlanCard(plan) {
    const isFeatured = plan.featured === true;
    const isCustom = plan.id === 'proyecto-personalizado';

    const cardClasses = isFeatured
        ? 'plan-card bg-primary-container rounded-3xl p-8 flex flex-col h-full relative overflow-hidden scale-105 shadow-2xl z-10'
        : 'plan-card bg-surface rounded-3xl p-8 border border-white/5 flex flex-col h-full hover:border-primary/30 transition-all relative';

    const labelClasses = isFeatured
        ? 'text-white/70 font-label-caps mb-4 block'
        : 'text-label-caps font-label-caps mb-4 block';

    const priceWrapperClasses = isFeatured
        ? 'flex items-baseline gap-1 mb-8 text-white'
        : 'flex items-baseline gap-1 mb-8';

    const featureTextClass = isFeatured
        ? 'text-white'
        : 'text-on-surface-variant';

    const checkIconClass = isFeatured
        ? 'material-symbols-outlined text-white text-sm'
        : 'material-symbols-outlined text-primary text-sm';

    const buttonClasses = isFeatured
        ? 'plan-whatsapp-btn w-full py-4 bg-white text-primary-container rounded-xl hover:bg-on-surface transition-all font-bold'
        : isCustom
            ? 'plan-select-btn plan-select-btn plan-whatsapp-btn w-full py-4 border border-primary/30 text-primary rounded-xl hover:bg-primary/10 transition-all font-bold'
            : 'plan-select-btn plan-whatsapp-btn w-full py-4 border border-white/10 rounded-xl hover:bg-white/5 transition-all font-bold';

    const badgeHtml = plan.badge
        ? `
            <div class="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                ${escapeHtml(plan.badge)}
            </div>
        `
        : '';

    const priceHtml = plan.pricePrefix
        ? `
            <div class="${priceWrapperClasses}">
                <span class="text-body-md">${escapeHtml(plan.pricePrefix)}</span>
                <span class="text-headline-lg font-display">${escapeHtml(plan.price)}</span>
            </div>
        `
        : `
            <div class="${priceWrapperClasses}">
                <span class="text-headline-md font-display">${escapeHtml(plan.price)}</span>
            </div>
        `;

    const featuresHtml = Array.isArray(plan.features) && plan.features.length > 0
        ? `
            <ul class="flex flex-col gap-4 mb-10 flex-grow">
                ${plan.features.map((feature) => `
                    <li class="flex items-center gap-2 ${featureTextClass}">
                        <span class="${checkIconClass}">check_circle</span>
                        ${escapeHtml(feature)}
                    </li>
                `).join('')}
            </ul>
        `
        : `
            <p class="text-on-surface-variant mb-10 flex-grow">
                ${escapeHtml(plan.description || '')}
            </p>
        `;

    return `
        <div class="${cardClasses}" data-plan="${escapeHtml(plan.name)}">
            ${badgeHtml}

            <span class="${labelClasses}">
                ${escapeHtml(plan.label)}
            </span>

            ${priceHtml}

            ${featuresHtml}

            <button
                type="button"
                data-plan="${escapeHtml(plan.name)}"
                class="${buttonClasses}">
                ${escapeHtml(plan.buttonText)}
            </button>
        </div>
    `;
}

function setupPlanWhatsappButtons() {
    const planButtons = document.querySelectorAll('.plan-whatsapp-btn');

    planButtons.forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();

            const planName = button.dataset.plan || 'un plan';

            const message = `Hola, vengo desde la web y vi el plan de ${planName}. Me gustaría conocer más información, ¿podemos contactarnos?`;

            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappUrl, '_blank');
        });
    });
}

function setupPlanSelection() {
    console.log("entro aqui")
    const planCards = document.querySelectorAll('.plan-card');
    console.log(planCards)

    planCards.forEach((card) => {
        const button = card.querySelector('.plan-select-btn');

        // if (!button) return;

        function selectPlan() {
            planCards.forEach((item) => {
                item.classList.remove('plan-selected');

                const itemButton = item.querySelector('.plan-select-btn');

                if (itemButton) {
                    itemButton.textContent = item.dataset.plan === 'Proyecto Personalizado'
                        ? 'Contactar Ahora'
                        : 'Seleccionar';
                }
            });

            card.classList.add('plan-selected');

            button.textContent = card.dataset.plan === 'Proyecto Personalizado'
                ? 'Cotizar Ahora'
                : 'Seleccionado';
        }

        card.addEventListener('click', selectPlan);
    });
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

loadPlans();