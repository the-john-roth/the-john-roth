document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.slider-container');
    const handle = document.querySelector('.slider-handle');
    const oldImageWrapper = document.querySelector('.image-wrapper.old');

    let isDragging = false;

    // --- Mouse Down / Touch Start ---
    handle.addEventListener('mousedown', (e) => {
        isDragging = true;
        container.style.cursor = 'ew-resize';
        // Prevent default browser drag behavior
        e.preventDefault();
    });

    // --- Mouse Up / Touch End ---
    document.addEventListener('mouseup', () => {
        isDragging = false;
        container.style.cursor = 'ew-resize';
    });

    // --- Mouse Move / Touch Move ---
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        // 1. Get the x-coordinate of the mouse
        const mouseX = e.clientX;
        
        // 2. Get the bounding box of the container
        const containerRect = container.getBoundingClientRect();

        // 3. Calculate the new width for the 'old' image
        // mouseX - containerRect.left gives the position relative to the container's left edge
        let newWidth = mouseX - containerRect.left;

        // 4. Clamp the value between 0 and container width
        if (newWidth < 0) newWidth = 0;
        if (newWidth > containerRect.width) newWidth = containerRect.width;

        // 5. Apply the new width to the old image wrapper
        oldImageWrapper.style.width = newWidth + 'px';

        // 6. Move the handle to the same position
        // We use newWidth / containerRect.width * 100 to get the percentage
        handle.style.left = (newWidth / containerRect.width) * 100 + '%';
    });
});