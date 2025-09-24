function showPage(pageId) {
            // Ocultar todas las páginas
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Mostrar la página seleccionada
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
                
                // Scroll suave hacia arriba
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        }

        // Agregar efecto de carga suave
        document.addEventListener('DOMContentLoaded', function() {
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.5s ease';
                document.body.style.opacity = '1';
            }, 100);
        });

        // Agregar interactividad adicional para mejorar UX
        document.addEventListener('DOMContentLoaded', function() {
            // Efecto hover adicional para las tarjetas
            const cards = document.querySelectorAll('.Tarjetas, .TarjetaWeb, .Tarjeta, .info-card, .Estadisticas');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.boxShadow = this.classList.contains('Estadisticas') ? 
                        '0 5px 15px rgba(0,0,0,0.1)' : '0 10px 30px rgba(0,0,0,0.1)';
                });
            });
        });