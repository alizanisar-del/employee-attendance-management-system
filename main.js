document.addEventListener('DOMContentLoaded', function () {
    // Sidebar toggle for mobile
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    const sidebarCollapse = document.getElementById('sidebarCollapse');

    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', function () {
            sidebar.classList.toggle('active');
            content.classList.toggle('active');
        });
    }

    // Tooltips initialization (Bootstrap)
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // Handle Active Menu based on URL
    const currentLocation = location.pathname.split("/").slice(-1)[0];
    const menuItems = document.querySelectorAll('#sidebar ul li a');

    menuItems.forEach(item => {
        const itemHref = item.getAttribute('href').split("/").slice(-1)[0];
        if (itemHref === currentLocation || (currentLocation === "" && itemHref === "index.html")) {
            item.parentElement.classList.add('active');
        } else {
            item.parentElement.classList.remove('active');
        }
    });

    // Manual Dropdown Init (Fix for potential inconsistencies)
    var dropdownElementList = [].slice.call(document.querySelectorAll('[data-bs-toggle="dropdown"]'))
    var dropdownList = dropdownElementList.map(function (dropdownToggleEl) {
        return new bootstrap.Dropdown(dropdownToggleEl)
    });

    // 1. Generic Form Submission Handle (Filters/Search/Forms)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            const action = form.getAttribute('action');
            if (action && action !== '#' && !action.includes('javascript:void(0)')) return;

            e.preventDefault();

            // Find the button that triggered or the main submit button
            let btn = form.querySelector('button[type="submit"]') ||
                form.querySelector('button:not([type="button"])') ||
                form.querySelector('input[type="submit"]');

            if (!btn) return;

            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';
            btn.disabled = true;

            setTimeout(() => {
                // If inside a modal, close it
                const modalEl = btn.closest('.modal');
                if (modalEl) {
                    const modal = bootstrap.Modal.getInstance(modalEl);
                    if (modal) modal.hide();
                }

                alert('Success: Operation completed successfully!');
                btn.innerHTML = originalText;
                btn.disabled = false;
                form.reset();
            }, 1000);
        });
    });

    // 2. Extra Action Buttons Handle (Non-form buttons: Export, Filter, Apply, Payslip)
    const actionBtns = document.querySelectorAll('.btn');
    actionBtns.forEach(btn => {
        const text = btn.innerText.toLowerCase();
        const keywords = ['export', 'print', 'generate', 'download', 'filter', 'apply', 'payslip'];

        const hasKeyword = keywords.some(k => text.includes(k));

        if (hasKeyword) {
            // Avoid double attaching if inside a form (form handler deals with it)
            if (btn.closest('form') && (btn.type === 'submit' || !btn.type || btn.type === '')) return;

            // Avoid double attaching if it's already a modal trigger
            if (btn.hasAttribute('data-bs-toggle') && btn.getAttribute('data-bs-toggle') !== 'tooltip') return;

            btn.addEventListener('click', function (e) {
                // If it's a real link, let it go
                if (btn.tagName === 'A' && btn.getAttribute('href') && btn.getAttribute('href') !== '#') return;

                e.preventDefault();
                const btnLabel = btn.innerText.trim();
                const originalContent = btn.innerHTML;

                btn.disabled = true;
                btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';

                setTimeout(() => {
                    alert('Success: ' + btnLabel + ' has been completed!');
                    btn.innerHTML = originalContent;
                    btn.disabled = false;
                }, 1200);
            });
        }
    });

    // 3. Delete Confirmation
    const deleteBtns = document.querySelectorAll('.btn-danger, .btn-outline-danger');
    deleteBtns.forEach(btn => {
        const text = btn.innerText.toLowerCase();
        if (text.includes('delete') || text.includes('remove')) {
            if (btn.hasAttribute('data-bs-toggle')) return;

            btn.addEventListener('click', function (e) {
                e.preventDefault();
                if (confirm('Are you sure you want to perform this action?')) {
                    alert('Action completed successfully!');
                }
            });
        }
    });
});
