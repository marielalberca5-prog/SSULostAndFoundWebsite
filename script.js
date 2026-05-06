document.addEventListener('DOMContentLoaded', () => {
    // Function to handle image preview for file input fields
    window.previewImage = function(event, previewId) {
        const reader = new FileReader();
        reader.onload = function() {
            const output = document.getElementById(previewId);
            if (output) {
                output.src = reader.result;
                output.style.display = "block";
                const previewText = document.getElementById(previewId + 'Text');
                if (previewText) previewText.style.display = "none";
            }
        }
        if (event.target.files[0]) {
            reader.readAsDataURL(event.target.files[0]);
        } else {
            const output = document.getElementById(previewId);
            if (output) {
                output.src = "#";
                output.style.display = "none";
                const previewText = document.getElementById(previewId + 'Text');
                if (previewText) previewText.style.display = "block";
            }
        }
    };

    // Helper function to get lost items from local storage
    function getLostItems() {
        const items = localStorage.getItem('lostItems');
        return items ? JSON.parse(items) : [];
    }

    // Helper function to save lost items to local storage
    function saveLostItems(items) {
        localStorage.setItem('lostItems', JSON.stringify(items));
    }

    // Helper function to get found items from local storage
    function getFoundItems() {
        const items = localStorage.getItem('foundItems');
        return items ? JSON.parse(items) : [];
    }

    // Helper function to save found items to local storage
    function saveFoundItems(items) {
        localStorage.setItem('foundItems', JSON.stringify(items));
    }

    // Handle Lost Item Form Submission (from report-lost.html)
    const lostItemForm = document.getElementById('lostItemForm');
    if (lostItemForm) {
        lostItemForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newItem = {
                id: Date.now(),
                itemName: document.getElementById('itemName').value,
                itemDescription: document.getElementById('itemDescription').value,
                lostLocation: document.getElementById('lostLocation').value,
                lostDate: document.getElementById('lostDate').value,
                yourName: document.getElementById('yourName').value,
                contactInfo: document.getElementById('contactInfo').value,
                reportedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
            };

            const lostItems = getLostItems();
            lostItems.unshift(newItem); // Add new item to the beginning
            saveLostItems(lostItems);

            alert('Your lost item report has been submitted! It will now appear on the "View Lost" page.');
            lostItemForm.reset(); // Clear the form

            // Reset image preview
            const imgPreview = document.getElementById('lostItemPreview');
            if (imgPreview) {
                imgPreview.src = "#";
                imgPreview.style.display = "none";
            }
            const imgPreviewText = document.getElementById('lostItemPreviewText');
            if (imgPreviewText) imgPreviewText.style.display = "block";
            const fileInput = document.getElementById('item_photo');
            if (fileInput) fileInput.value = ''; // Clear file input value

            window.location.href = 'view-lost.html'; // Redirect to view lost items
        });
    }

    // Load Lost Items onto the View Lost Items Page (view-lost.html)
    const lostItemsTableBody = document.getElementById('lostItemsList');
    if (lostItemsTableBody) {
        const lostItems = getLostItems();

        if (lostItems.length === 0) {
            lostItemsTableBody.innerHTML = '<tr><td colspan="6" class="no-items-message">No lost items reported yet. Be the first!</td></tr>';
            const table = document.getElementById('lost_items_table');
            if (table) table.querySelector('thead').style.display = 'none'; // Hide header if no items
        } else {
            const table = document.getElementById('lost_items_table');
            if (table) table.querySelector('thead').style.display = ''; // Show header if items exist

            lostItemsTableBody.innerHTML = ''; // Clear existing content
            lostItems.forEach(item => {
                const newRow = lostItemsTableBody.insertRow();
                newRow.innerHTML = `
                    <td>${item.itemName}</td>
                    <td>${item.itemDescription}</td>
                    <td>${item.lostLocation}</td>
                    <td>${item.lostDate}</td>
                    <td>(Photo not saved yet)</td>
                    <td>${item.contactInfo}</td>
                `;
            });
        }
    }

    // Handle Found Item Form Submission (from report-found.html)
    const foundItemForm = document.getElementById('foundItemForm');
    if (foundItemForm) {
        foundItemForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newItem = {
                id: Date.now(),
                itemName: document.getElementById('found_item_name').value,
                itemDescription: document.getElementById('found_description').value,
                foundLocation: document.getElementById('found_location').value,
                foundDate: document.getElementById('date_found').value,
                yourName: document.getElementById('finder_name').value,
                contactInfo: document.getElementById('finder_email').value,
                reportedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
            };

            const foundItems = getFoundItems();
            foundItems.unshift(newItem); // Add new item to the beginning
            saveFoundItems(foundItems);

            alert('Your found item report has been submitted! It will now appear on the "View Found" page.');
            foundItemForm.reset(); // Clear the form

            // Reset image preview
            const foundImgPreview = document.getElementById('foundItemPreview');
            if (foundImgPreview) {
                foundImgPreview.src = "#";
                foundImgPreview.style.display = "none";
            }
            const foundImgPreviewText = document.getElementById('foundItemPreviewText');
            if (foundImgPreviewText) foundImgPreviewText.style.display = "block";
            const foundFileInput = document.getElementById('found_item_photo');
            if (foundFileInput) foundFileInput.value = ''; // Clear file input value

            window.location.href = 'view-found.html'; // Redirect to view found items
        });
    }

    // Load Found Items onto the View Found Items Page (view-found.html)
    const foundItemsTableBody = document.getElementById('foundItemsList');
    if (foundItemsTableBody) {
        const foundItems = getFoundItems();

        if (foundItems.length === 0) {
            foundItemsTableBody.innerHTML = '<tr><td colspan="6" class="no-items-message">No found items reported yet. Be the first!</td></tr>';
            const table = document.getElementById('found_items_table');
            if (table) table.querySelector('thead').style.display = 'none'; // Hide header if no items
        } else {
            const table = document.getElementById('found_items_table');
            if (table) table.querySelector('thead').style.display = ''; // Show header if items exist

            foundItemsTableBody.innerHTML = ''; // Clear existing content
            foundItems.forEach(item => {
                const newRow = foundItemsTableBody.insertRow();
                newRow.innerHTML = `
                    <td>${item.itemName}</td>
                    <td>${item.itemDescription}</td>
                    <td>${item.foundLocation}</td>
                    <td>${item.foundDate}</td>
                    <td>(Photo not saved yet)</td>
                    <td>${item.contactInfo}</td>
                `;
            });
        }
    }


    // Filter function for tables (used on view-lost.html and view-found.html)
    window.filterTable = function() {
        var input, filter, table, tr, td, i, txtValue;
        input = document.getElementById("search_item");
        filter = input.value.toUpperCase();

        if (document.getElementById('lost_items_table')) {
            table = document.getElementById("lost_items_table");
        } else if (document.getElementById('found_items_table')) {
            table = document.getElementById("found_items_table");
        } else {
            return; // No table to filter
        }

        tr = table.getElementsByTagName("tr");
        var foundCount = 0;
        var tableHeaderOffset = table.querySelector('thead') ? 1 : 0; // Skip header row

        for (i = tableHeaderOffset; i < tr.length; i++) {
            var itemFound = false;
            // Check first two columns (Item Name and Description)
            td1 = tr[i].getElementsByTagName("td")[0];
            td2 = tr[i].getElementsByTagName("td")[1];

            if (td1 && td2) {
                txtValue1 = td1.textContent || td1.innerText;
                txtValue2 = td2.textContent || td2.innerText;

                if (txtValue1.toUpperCase().indexOf(filter) > -1 || txtValue2.toUpperCase().indexOf(filter) > -1) {
                    tr[i].style.display = "";
                    itemFound = true;
                    foundCount++;
                } else {
                    tr[i].style.display = "none";
                }
            }
        }

        var noItemsMsg = document.getElementById("no_items_msg");
        if (foundCount === 0 && filter !== "") {
            noItemsMsg.style.display = "block";
            // Hide the actual table body if no results, but keep header visible if it was already visible
            if (table.querySelector('tbody')) table.querySelector('tbody').style.display = 'none';
        } else {
            noItemsMsg.style.display = "none";
            if (table.querySelector('tbody')) table.querySelector('tbody').style.display = ''; // Show body
        }

        // Adjust header visibility based on initial empty state or filter results
        if (lostItemsTableBody && lostItemsTableBody.children.length === 1 && lostItemsTableBody.children[0].classList.contains('no-items-message')) {
             table.querySelector('thead').style.display = 'none';
        } else if (foundItemsTableBody && foundItemsTableBody.children.length === 1 && foundItemsTableBody.children[0].classList.contains('no-items-message')) {
             table.querySelector('thead').style.display = 'none';
        } else if (foundCount === 0 && filter === "") {
             // If no items at all and no filter, hide header (handled by initial load)
             // Or if all items filtered out, hide header only if it wasn't already hidden due to no items
        } else {
            // Otherwise, ensure header is visible
            if (table.querySelector('thead')) table.querySelector('thead').style.display = '';
        }
    };


    // Image Modal Logic (for future implementation if photos are saved and displayed)
    var modal = document.getElementById("myModal");
    var modalImg = document.getElementById("img01");
    var captionText = document.getElementById("caption");

    window.openModal = function(src, alt) {
        if (modal && modalImg && captionText) {
            modal.style.display = "block";
            modalImg.src = src;
            captionText.innerHTML = alt;
        }
    };

    var closeSpan = document.querySelector(".modal .close");
    if (closeSpan) {
        closeSpan.onclick = function() {
            if (modal) modal.style.display = "none";
        };
    }

    window.onclick = function(event) {
        if (event.target == modal && modal) {
            modal.style.display = "none";
        }
    };
});