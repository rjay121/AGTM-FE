// File: dashboard.js
// Dashboard JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Charts
    initCharts();
    
    // Initialize Sidebar Toggle
    initSidebarToggle();
    
    // Initialize Notifications
    initNotifications();
    
    // Initialize Dropdowns
    initDropdowns();
    
    // Initialize Quick Actions
    initQuickActions();
});

// Initialize Charts
function initCharts() {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart').getContext('2d');
    const salesChart = new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Sales (₦)',
                data: [450000, 520000, 480000, 610000, 720000, 680000, 750000],
                borderColor: 'rgba(212, 175, 55, 1)',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }, {
                label: 'Orders',
                data: [15, 18, 16, 22, 25, 24, 28],
                borderColor: 'rgba(33, 150, 243, 1)',
                backgroundColor: 'rgba(33, 150, 243, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    });
    
    // Order Status Chart
    const orderCtx = document.getElementById('orderStatusChart').getContext('2d');
    const orderChart = new Chart(orderCtx, {
        type: 'doughnut',
        data: {
            labels: ['New', 'Processing', 'Shipped', 'Completed'],
            datasets: [{
                data: [3, 5, 2, 42],
                backgroundColor: [
                    'rgba(33, 150, 243, 0.8)',
                    'rgba(255, 152, 0, 0.8)',
                    'rgba(103, 58, 183, 0.8)',
                    'rgba(76, 175, 80, 0.8)'
                ],
                borderColor: [
                    'rgba(33, 150, 243, 1)',
                    'rgba(255, 152, 0, 1)',
                    'rgba(103, 58, 183, 1)',
                    'rgba(76, 175, 80, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            },
            cutout: '70%'
        }
    });
    
    // Period Selector
    document.querySelector('.chart-period').addEventListener('change', function(e) {
        const period = e.target.value;
        // In a real app, you would fetch new data based on period
        console.log('Period changed to:', period);
        
        // Update chart data based on period
        if (period === 'Last 7 days') {
            salesChart.data.labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            salesChart.data.datasets[0].data = [120000, 145000, 98000, 167000, 189000, 210000, 185000];
            salesChart.data.datasets[1].data = [4, 6, 3, 8, 9, 10, 8];
        } else if (period === 'Last 30 days') {
            salesChart.data.labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            salesChart.data.datasets[0].data = [520000, 610000, 580000, 720000];
            salesChart.data.datasets[1].data = [18, 22, 20, 25];
        } else if (period === 'Last 3 months') {
            salesChart.data.labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
            salesChart.data.datasets[0].data = [450000, 520000, 480000, 610000, 720000, 680000, 750000];
            salesChart.data.datasets[1].data = [15, 18, 16, 22, 25, 24, 28];
        }
        
        salesChart.update();
    });
}

// Initialize Sidebar Toggle
function initSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.dashboard-sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        const isMobile = window.innerWidth <= 992;
        const isClickInsideSidebar = sidebar.contains(event.target);
        const isClickOnToggle = sidebarToggle && sidebarToggle.contains(event.target);
        
        if (isMobile && sidebar.classList.contains('active') && !isClickInsideSidebar && !isClickOnToggle) {
            sidebar.classList.remove('active');
        }
    });
}

// Initialize Notifications
function initNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    const notificationDropdown = document.querySelector('.notification-dropdown-content');
    
    if (notificationBtn && notificationDropdown) {
        // Toggle dropdown on button click
        notificationBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationDropdown.style.display = 
                notificationDropdown.style.display === 'block' ? 'none' : 'block';
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!notificationBtn.contains(e.target) && !notificationDropdown.contains(e.target)) {
                notificationDropdown.style.display = 'none';
            }
        });
    }
    
    // Mark notifications as read
    const notificationItems = document.querySelectorAll('.notification-item.new');
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.remove('new');
            updateNotificationCount();
        });
    });
}

// Update notification count
function updateNotificationCount() {
    const newNotifications = document.querySelectorAll('.notification-item.new').length;
    const notificationCount = document.querySelector('.notification-count');
    
    if (notificationCount) {
        if (newNotifications > 0) {
            notificationCount.textContent = newNotifications;
            notificationCount.style.display = 'flex';
        } else {
            notificationCount.style.display = 'none';
        }
    }
}

// Initialize Dropdowns
function initDropdowns() {
    const userBtn = document.querySelector('.user-btn');
    const userDropdown = document.querySelector('.user-dropdown-content');
    
    if (userBtn && userDropdown) {
        // Toggle dropdown on button click
        userBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.style.display = 
                userDropdown.style.display === 'block' ? 'none' : 'block';
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.style.display = 'none';
            }
        });
    }
}

// Initialize Quick Actions
function initQuickActions() {
    const quickActions = document.querySelectorAll('.quick-action');
    
    quickActions.forEach(action => {
        action.addEventListener('click', function(e) {
            const actionText = this.querySelector('span').textContent;
            console.log('Quick action clicked:', actionText);
            
            // In a real app, you would navigate to the appropriate section
            // For now, show a loading indicator
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Loading...</span>';
            
            setTimeout(() => {
                // Reset after 1 second (simulating navigation)
                const iconClass = this.getAttribute('href') === '#upload' ? 'fa-plus-circle' :
                                 this.getAttribute('href') === '#orders' ? 'fa-shopping-cart' :
                                 this.getAttribute('href') === '#rfqs' ? 'fa-file-invoice-dollar' :
                                 this.getAttribute('href') === '#messages' ? 'fa-comments' :
                                 this.getAttribute('href') === '#analytics' ? 'fa-chart-line' : 'fa-cog';
                
                this.innerHTML = `<i class="fas ${iconClass}"></i><span>${actionText}</span>`;
                
                // Show success message
                showToast(`Navigating to ${actionText.toLowerCase()}...`);
            }, 1000);
        });
    });
}

// Show toast notification
function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add toast styles
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        padding: 15px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    const toastContent = toast.querySelector('.toast-content');
    toastContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
    `;
    
    toastContent.querySelector('i').style.cssText = `
        color: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        font-size: 1.2rem;
    `;
    
    toastContent.querySelector('span').style.cssText = `
        font-size: 0.9rem;
        color: #333;
    `;
    
    const toastClose = toast.querySelector('.toast-close');
    toastClose.style.cssText = `
        background: none;
        border: none;
        color: #999;
        cursor: pointer;
        font-size: 0.9rem;
        margin-left: 10px;
    `;
    
    toastClose.addEventListener('click', () => toast.remove());
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
    
    // Add animation keyframes
    if (!document.querySelector('#toast-animations')) {
        const style = document.createElement('style');
        style.id = 'toast-animations';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize order action buttons
function initOrderActions() {
    const orderButtons = document.querySelectorAll('.btn-action');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const orderId = row.querySelector('td:first-child').textContent;
            const actionText = this.textContent;
            
            // Show processing message
            const originalText = this.textContent;
            this.textContent = 'Processing...';
            this.disabled = true;
            
            setTimeout(() => {
                // Update status based on action
                let newStatus = '';
                let newAction = '';
                
                if (actionText === 'Process') {
                    newStatus = 'Processing';
                    newAction = 'Update';
                } else if (actionText === 'Update') {
                    newStatus = 'Shipped';
                    newAction = 'Track';
                } else if (actionText === 'Track') {
                    newStatus = 'Completed';
                    newAction = 'Invoice';
                }
                
                if (newStatus) {
                    const statusCell = row.querySelector('.status-badge');
                    statusCell.textContent = newStatus;
                    statusCell.className = `status-badge status-${newStatus.toLowerCase()}`;
                    
                    this.textContent = newAction;
                    this.disabled = false;
                    
                    showToast(`Order ${orderId} updated to ${newStatus}`, 'success');
                }
            }, 1500);
        });
    });
}

// Initialize RFQ action buttons
function initRFQActions() {
    const quoteButtons = document.querySelectorAll('.rfq-actions .btn-primary');
    
    quoteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const rfqItem = this.closest('.rfq-item');
            const rfqTitle = rfqItem.querySelector('h4').textContent;
            
            // Show quote modal or redirect to quote page
            showToast(`Preparing quote for: ${rfqTitle}`, 'info');
            
            // In a real app, you would show a quote form modal
            // For now, simulate navigation
            setTimeout(() => {
                showToast(`Quote form opened for ${rfqTitle}`, 'success');
                rfqItem.classList.remove('new');
                updateNotificationCount();
            }, 1000);
        });
    });
}

// Call initialization functions for interactive elements
setTimeout(() => {
    initOrderActions();
    initRFQActions();
}, 1000);