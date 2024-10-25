
// retrieve immediately on document load
window.addEventListener('DOMContentLoaded', async () => {
    console.log("Document loaded, JavaScript running!");

    const response = await fetch('/quotes');
    const quotes = await response.json();
    hideError(); 
    
    const list = document.getElementById('thelist');
    const template = document.getElementById('template');
    list.innerHTML = '';

    quotes.forEach(q => {
        // clone the template
        const item = template.cloneNode(true);
        

        //modify values
        item.id = "";
        item.classList.remove('d-none');

        const quoteId = q.id;

        //hook the event handlers
        item.getElementsByClassName("quote-text")[0].textContent = q.text;
        item.getElementsByClassName("quote-speaker")[0].textContent = q.speaker;
        item.getElementsByClassName("quote-source")[0].textContent = q.source;

        const deleteRow = item.getElementsByClassName("delete-row")[0];

        item.addEventListener('mouseenter', () => {
            // console.log(deleteRow);
            deleteRow.style.visibility = 'visible'; 
            console.log(q);
        });

        item.addEventListener('mouseleave', () => {
            // console.log(deleteRow);
            deleteRow.style.visibility = 'hidden';
            // console.log(deleteRow);
        });


        const deleteButton = deleteRow.querySelector('div');
        deleteButton.addEventListener('click', async (e) => {
            item.remove(); 

            await fetch(`/delete/${quoteId}`, {
                method: 'DELETE',
            });


        });


        // append to the list and make visible
        list.appendChild(item);

    });
});

const hideError = () => {
    document.getElementById('error_msg').style.display = 'none';   
}
