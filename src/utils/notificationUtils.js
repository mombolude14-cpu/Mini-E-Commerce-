let container = null;

function initNotificationContainer() {
    if (!container) {
        container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
}

export function showNotification(message, type = 'success') {
    initNotificationContainer();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? '<i class="fas fa-check-circle" style="color: #10B981;"></i>' : '<i class="fas fa-info-circle"></i>';
    
    notification.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;

    container.appendChild(notification);

    // Remove notification element after animation finishes (3s total)
    setTimeout(() => {
        if (container.contains(notification)) {
            container.removeChild(notification);
        }
    }, 3000);
}
