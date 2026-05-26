const BACKEND_URL = 'http://10.57.30.232:8080/api/articles';

fetch(BACKEND_URL)
    .then(res => {
        if (!res.ok) throw new Error('Error en la respuesta del servidor');
        return res.json();
    })
    .then(articles => {
        const list = document.getElementById('article-list');
        list.innerHTML = '';

        articles.forEach(article => {
            const li = document.createElement('li');
            li.textContent = `${article.nombre}`;
            list.appendChild(li);
        });
    })
    .catch(err => {
        const list = document.getElementById('article-list');
        if (list) {
            list.textContent = 'Error al cargar los artículos. Verifica la consola.';
        }
        console.error('Error detallado:', err);
    });

