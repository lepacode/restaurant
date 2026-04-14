var menuData = {
    categorias: ['Sandwiches', 'Hamburguesas', 'Pizzas', 'Postres', 'Bebidas'],
    productos: {
        Sandwiches: [
            {
                nombre: 'Sándwich de Milanesa',
                descripcion: 'Milanesa de ternera en pan francés con lechuga, tomate y mayonesa.',
                precio: '5.000',
                imagen: 'assets/sandwich/sand1.webp'
            },
            {
                nombre: 'Lomito Completo',
                descripcion: 'Bife de lomo tiernizado, jamón, queso, huevo a la plancha, lechuga y tomate.',
                precio: '7.000',
                imagen: 'assets/sandwich/sand2.webp'
            },
            {
                nombre: 'Sándwich de Bondiola',
                descripcion: 'Bondiola de cerdo desmechada con cebolla caramelizada y salsa criolla.',
                precio: '6.500',
                imagen: 'assets/sandwich/sand3.webp'
            },
            {
                nombre: 'Milanesa Completa',
                descripcion: 'La mila de siempre: jamón, queso, huevo frito, lechuga y tomate.',
                precio: '6.000',
                imagen: 'assets/sandwich/sand4.webp'
            }
        ],
        Hamburguesas: [
            {
                nombre: 'Hamburguesa Clásica',
                descripcion: 'Medallón de carne, queso cheddar, tomate, lechuga y aderezo especial.',
                precio: '5.500',
                imagen: 'assets/hamburguesa/hamb1.webp'
            },
            {
                nombre: 'Hamburguesa Bacon BBQ',
                descripcion: 'Doble carne, bacon crocante, salsa barbacoa y cebolla caramelizada.',
                precio: '6.500',
                imagen: 'assets/hamburguesa/hamb2.webp'
            },
            {
                nombre: 'Hamburguesa Completa',
                descripcion: 'Carne, jamón, queso, huevo frito, lechuga y tomate. ¡Un clásico!',
                precio: '6.000',
                imagen: 'assets/hamburguesa/hamb3.webp'
            },
            {
                nombre: 'Hamburguesa Crispy',
                descripcion: 'Medallón de carne, queso, panceta y cebolla crispy super crocante.',
                precio: '6.800',
                imagen: 'assets/hamburguesa/hamb4.webp'
            }
        ],
        Pizzas: [
            {
                nombre: 'Pizza Fugazzeta',
                descripcion: 'Masa a la piedra con abundante mozzarella y cebolla fundida al horno.',
                precio: '7.500',
                imagen: 'assets/pizzas/pizza1.webp'
            },
            {
                nombre: 'Pizza Calabresa',
                descripcion: 'Muzzarella, salsa de tomate y rodajas de longaniza picantona.',
                precio: '8.500',
                imagen: 'assets/pizzas/pizza2.webp'
            },
            {
                nombre: 'Pizza de Muzzarella',
                descripcion: 'La tradicional de molde con salsa de tomate, mucha muzza y aceitunas.',
                precio: '6.500',
                imagen: 'assets/pizzas/pizza3.webp'
            },
            {
                nombre: 'Pizza Especial',
                descripcion: 'Muzzarella, jamón, morrones asados y aceitunas verdes.',
                precio: '8.000',
                imagen: 'assets/pizzas/pizza4.webp'
            }
        ],
        Postres: [
            {
                nombre: 'Flan Mixto',
                descripcion: 'Flan casero tradicional con abundante dulce de leche y crema chantilly.',
                precio: '3.000',
                imagen: 'assets/postre/post1.webp'
            },
            {
                nombre: 'Copa Helada Sundae',
                descripcion: 'Helado de crema americana con salsa de chocolate y maní picado.',
                precio: '3.500',
                imagen: 'assets/postre/post2.webp'
            },
            {
                nombre: 'Chocotorta',
                descripcion: 'El postre argentino infaltable: chocolinas, crema y dulce de leche.',
                precio: '4.000',
                imagen: 'assets/postre/post3.webp'
            },
            {
                nombre: 'Tarta Brownie',
                descripcion: 'Brownie de chocolate intenso con una generosa capa de dulce de leche.',
                precio: '3.800',
                imagen: 'assets/postre/post4.webp'
            }
        ],
        Bebidas: [
            {
                nombre: 'Coca-Cola 500ml',
                descripcion: 'La clásica Coca-Cola bien helada, ideal para acompañar el menú.',
                precio: '1.500',
                imagen: 'assets/bebida/beb1.webp'
            },
            {
                nombre: '7UP 500ml',
                descripcion: 'Gaseosa 7Up sabor lima limón, súper refrescante y ligera.',
                precio: '1.500',
                imagen: 'assets/bebida/beb2.webp'
            },
            {
                nombre: 'Sprite 500ml',
                descripcion: 'Sprite lima-limón en su punto justo de frío.',
                precio: '1.500',
                imagen: 'assets/bebida/beb3.webp'
            },
            {
                nombre: 'Agua Mineral 500ml',
                descripcion: 'Agua mineral natural, fresca y liviana.',
                precio: '1.000',
                imagen: 'assets/bebida/beb4.webp'
            }
        ]
    }
};

/* ===== ICONOS SVG PARA CADA TIPO ===== */
var iconosSVG = {
    sandwich: '<svg viewBox="0 0 24 24"><path d="M3 6C3 4.9 3.9 4 5 4H19C20.1 4 21 4.9 21 6V8C21 9.1 20.1 10 19 10H5C3.9 10 3 9.1 3 8V6ZM4 12H20L19 20H5L4 12ZM7 6H9V8H7V6ZM11 6H13V8H11V6Z"/></svg>',
    burger: '<svg viewBox="0 0 24 24"><path d="M5 10C5 6.13 8.13 3 12 3S19 6.13 19 10H5ZM4 12H20C20.55 12 21 12.45 21 13S20.55 14 20 14H4C3.45 14 3 13.55 3 13S3.45 12 4 12ZM5 16H19C19.55 16 20 16.45 20 17V18C20 19.66 18.66 21 17 21H7C5.34 21 4 19.66 4 18V17C4 16.45 4.45 16 5 16Z"/></svg>',
    pizza: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM12 4C12.33 4 12.67 4.02 13 4.06L12 8L11 4.06C11.33 4.02 11.67 4 12 4ZM4.06 13L8 12L4.06 11C4.02 11.33 4 11.67 4 12S4.02 12.67 4.06 13ZM12 20C11.67 20 11.33 19.98 11 19.94L12 16L13 19.94C12.67 19.98 12.33 20 12 20ZM8.5 8.5L6.34 5.34C7.1 4.62 8.02 4.08 9.04 3.76L8.5 8.5ZM15.5 8.5L14.96 3.76C15.98 4.08 16.9 4.62 17.66 5.34L15.5 8.5ZM19.94 11L16 12L19.94 13C19.98 12.67 20 12.33 20 12S19.98 11.33 19.94 11ZM15.5 15.5L17.66 18.66C16.9 19.38 15.98 19.92 14.96 20.24L15.5 15.5ZM8.5 15.5L9.04 20.24C8.02 19.92 7.1 19.38 6.34 18.66L8.5 15.5Z"/></svg>',
    postre: '<svg viewBox="0 0 24 24"><path d="M12 2C9.24 2 7 4.24 7 7C7 8.4 7.6 9.65 8.56 10.54L6 18H18L15.44 10.54C16.4 9.65 17 8.4 17 7C17 4.24 14.76 2 12 2ZM12 4C13.66 4 15 5.34 15 7S13.66 10 12 10S9 8.66 9 7S10.34 4 12 4ZM8.8 16L9.6 13.5H14.4L15.2 16H8.8Z"/></svg>',
    bebida: '<svg viewBox="0 0 24 24"><path d="M6 2V4H8V4.29L5.28 20.24C5.1 21.24 5.88 22 6.88 22H17.12C18.12 22 18.9 21.24 18.72 20.24L16 4.29V4H18V2H6ZM9.32 8H14.68L15.08 10H8.92L9.32 8ZM8.12 14H15.88L16.28 16H7.72L8.12 14ZM7.44 18H16.56L16.88 20H7.12L7.44 18Z"/></svg>'
};

/* ===== REFERENCIAS DOM ===== */
var listaCategorias = document.getElementById('listaCategorias');
var contenedorMenu = document.getElementById('contenedorMenu');
var scrollBloqueado = false;

/* ===== RENDERIZAR CATEGORIAS ===== */
function renderCategorias() {
    listaCategorias.innerHTML = '';
    menuData.categorias.forEach(function (cat, index) {
        var btn = document.createElement('button');
        btn.className = 'categorias__btn' + (index === 0 ? ' categorias__btnActivo' : '');
        btn.textContent = cat;
        btn.setAttribute('data_cat', cat);
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        btn.addEventListener('click', function () {
            seleccionarCategoria(cat);
        });
        listaCategorias.appendChild(btn);
    });
}

/* ===== SELECCIONAR CATEGORIA ===== */
function seleccionarCategoria(cat) {
    scrollBloqueado = true;

    /* Actualizar estado visual de botones */
    var botones = listaCategorias.querySelectorAll('.categorias__btn');
    for (var i = 0; i < botones.length; i++) {
        var btn = botones[i];
        if (btn.getAttribute('data_cat') === cat) {
            btn.classList.add('categorias__btnActivo');
            btn.setAttribute('aria-selected', 'true');
            /* Centrar boton en el scroll horizontal */
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } else {
            btn.classList.remove('categorias__btnActivo');
            btn.setAttribute('aria-selected', 'false');
        }
    }

    /* Scroll vertical a la seccion correspondiente */
    var seccion = document.getElementById('grupo_' + cat);
    if (seccion) {
        var catAltura = document.querySelector('.categorias').offsetHeight;
        var destino = seccion.offsetTop - catAltura - 6;
        window.scrollTo({ top: destino, behavior: 'smooth' });
    }

    /* Desbloquear el scroll spy despues de un momento */
    setTimeout(function () {
        scrollBloqueado = false;
    }, 800);
}

/* ===== RENDERIZAR MENU ===== */
function renderMenu() {
    contenedorMenu.innerHTML = '';

    menuData.categorias.forEach(function (cat) {
        var grupo = document.createElement('div');
        grupo.className = 'menu__grupo';
        grupo.id = 'grupo_' + cat;

        /* Encabezado de categoria */
        var encabezado = document.createElement('div');
        encabezado.className = 'menu__encabezado';

        var titulo = document.createElement('h2');
        titulo.className = 'menu__titulo';
        titulo.textContent = cat;

        var linea = document.createElement('div');
        linea.className = 'menu__linea';

        var puntos = document.createElement('div');
        puntos.className = 'menu__puntos';
        puntos.setAttribute('aria-hidden', 'true');
        for (var p = 0; p < 3; p++) {
            var punto = document.createElement('span');
            punto.className = 'menu__punto';
            puntos.appendChild(punto);
        }

        encabezado.appendChild(titulo);
        encabezado.appendChild(linea);
        encabezado.appendChild(puntos);

        /* Grid de productos */
        var grid = document.createElement('div');
        grid.className = 'menu__grid';

        var productos = menuData.productos[cat];
        for (var i = 0; i < productos.length; i++) {
            var prod = productos[i];
            grid.appendChild(crearCard(prod));
        }

        grupo.appendChild(encabezado);
        grupo.appendChild(grid);
        contenedorMenu.appendChild(grupo);
    });
}

/* ===== CREAR CARD DE PRODUCTO ===== */
function crearCard(prod) {
    var card = document.createElement('article');
    card.className = 'card';

    /* Imagen */
    var imagen = document.createElement('div');
    imagen.className = 'card__imagen';

    var fondo = document.createElement('div');
    fondo.className = 'card__imagenFondo';
    fondo.style.backgroundImage = 'url("assets/fondo_card.webp")';
    fondo.style.backgroundSize = 'cover';
    fondo.style.backgroundPosition = 'center';

    var overlay = document.createElement('div');
    overlay.className = 'card__imagenOverlay';

    var imgProd = document.createElement('img');
    imgProd.src = prod.imagen;
    imgProd.className = 'card__productoImg';
    imgProd.alt = prod.nombre;

    imagen.appendChild(fondo);
    imagen.appendChild(overlay);
    imagen.appendChild(imgProd);

    /* Contenido */
    var contenido = document.createElement('div');
    contenido.className = 'card__contenido';

    var nombre = document.createElement('h3');
    nombre.className = 'card__nombre';
    nombre.textContent = prod.nombre;

    var descripcion = document.createElement('p');
    descripcion.className = 'card__descripcion';
    descripcion.textContent = prod.descripcion;

    var precio = document.createElement('span');
    precio.className = 'card__precio';
    precio.textContent = '$' + prod.precio;

    contenido.appendChild(nombre);
    contenido.appendChild(descripcion);
    contenido.appendChild(precio);

    card.appendChild(imagen);
    card.appendChild(contenido);

    return card;
}

/* ===== SCROLL SPY CON INTERSECTIONOBSERVER ===== */
function iniciarScrollSpy() {
    var opciones = {
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0
    };

    var observer = new IntersectionObserver(function (entries) {
        /* Si el scroll fue provocado por click, no actualizar */
        if (scrollBloqueado) return;

        for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            if (entry.isIntersecting) {
                var cat = entry.target.id.replace('grupo_', '');
                var botones = listaCategorias.querySelectorAll('.categorias__btn');
                for (var j = 0; j < botones.length; j++) {
                    var btn = botones[j];
                    if (btn.getAttribute('data_cat') === cat) {
                        btn.classList.add('categorias__btnActivo');
                        btn.setAttribute('aria-selected', 'true');
                        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    } else {
                        btn.classList.remove('categorias__btnActivo');
                        btn.setAttribute('aria-selected', 'false');
                    }
                }
                break;
            }
        }
    }, opciones);

    var grupos = contenedorMenu.querySelectorAll('.menu__grupo');
    for (var i = 0; i < grupos.length; i++) {
        observer.observe(grupos[i]);
    }
}

/* ===== INICIALIZACION ===== */
renderCategorias();
renderMenu();
iniciarScrollSpy();