const elements = document.querySelectorAll('.login-col');
    elements.forEach(element => element.remove());
    
  //https://epaper.jagran.com/epaper/19-Jul-2025-56-Gorakhpur-City-edition-Gorakhpur-City-page-1.html

    function redirectToIncrementPageInUrl() {
        let url = window.location.href;

        const updatedUrl =  url.replace(/page-(\d+)/, (match, pageNum) => {
            const incrementedPage = parseInt(pageNum) + 1;
            return `page-${incrementedPage}`;
        });

        window.location.href = updatedUrl;


    }
