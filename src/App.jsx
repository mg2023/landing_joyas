import { useEffect, useMemo, useState } from "react";

const ADMIN_EMAIL = "admin@joyeria.com";
const ADMIN_PASSWORD = "123456";
const STORAGE_KEY = "jewelryItems";
const WHATSAPP_PHONE = "5491112345678";

const placeholderImages = [
  "https://picsum.photos/seed/joya-1/900/700",
  "https://picsum.photos/seed/joya-2/900/700",
  "https://picsum.photos/seed/joya-3/900/700",
  "https://picsum.photos/seed/joya-4/900/700",
  "https://picsum.photos/seed/joya-5/900/700",
  "https://picsum.photos/seed/joya-6/900/700",
  "https://picsum.photos/seed/joya-7/900/700",
  "https://picsum.photos/seed/joya-8/900/700",
];

const defaultItems = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `Joya ${index + 1}`,
  image: placeholderImages[index],
  description: "Descripción breve de la pieza: material, estilo y acabado.",
  price: "0",
}));

const homeSections = [
  {
    title: "Joyería tradicional en Quilpué",
    description:
      "Descubre Joyería Brillo, una tienda donde encuentras piezas para ocasiones especiales y uso diario. Tenemos una selección cuidada para distintos estilos, gustos y presupuestos.",
    image: "https://picsum.photos/seed/store-about-1/1200/800",
  },
  {
    title: "Joyas para todos los gustos",
    description:
      "Trabajamos anillos, pulseras, aretes, collares y cadenas en diferentes metales y diseños. Nuestro catálogo combina estilos clásicos y modernos para que encuentres tu pieza ideal.",
    image: "https://picsum.photos/seed/store-about-2/1200/800",
  },
  {
    title: "Nuestro equipo de profesionales",
    description:
      "Te asesoramos de forma personalizada para elegir, diseñar o reparar tus joyas. Nos enfocamos en la calidad, el detalle y una atención cercana en cada pedido.",
    image: "https://picsum.photos/seed/store-about-3/1200/800",
  },
];

function getInitialItems() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return defaultItems;
  }

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return defaultItems;
    }
    return parsed;
  } catch {
    return defaultItems;
  }
}

function App() {
  const [items, setItems] = useState(getInitialItems);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentView, setCurrentView] = useState("home");
  const [currentStorePage, setCurrentStorePage] = useState(1);
  const [authError, setAuthError] = useState("");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [contactSuccess, setContactSuccess] = useState("");

  const whatsappLink = useMemo(() => {
    const text = encodeURIComponent(
      "Hola, vi tu catálogo de joyas y quiero más información.",
    );
    return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
  }, []);

  const cardsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(items.length / cardsPerPage));
  const paginatedItems = useMemo(() => {
    const start = (currentStorePage - 1) * cardsPerPage;
    return items.slice(start, start + cardsPerPage);
  }, [items, currentStorePage]);

  const updateItem = (id, field, value) => {
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const addNewCard = () => {
    setItems((prev) => {
      const nextId =
        prev.length > 0 ? Math.max(...prev.map((item) => item.id)) + 1 : 1;
      const newItem = {
        id: nextId,
        name: `Joya ${nextId}`,
        image: `https://picsum.photos/seed/joya-${nextId}/900/700`,
        description: "Descripción breve de la pieza: material, estilo y acabado.",
        price: "0",
      };
      const updated = [...prev, newItem];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleImageError = (id) => {
    const fallback = placeholderImages[id - 1];
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id && item.image !== fallback
          ? { ...item, image: fallback }
          : item,
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleImageUpload = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateItem(id, "image", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (
      loginForm.email.trim().toLowerCase() === ADMIN_EMAIL &&
      loginForm.password === ADMIN_PASSWORD
    ) {
      setIsAdmin(true);
      setCurrentView("home");
      setAuthError("");
      setLoginForm({ email: "", password: "" });
      return;
    }

    setAuthError("Credenciales inválidas.");
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentView("home");
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    setContactSuccess("Mensaje enviado. Te responderemos pronto.");
    setContactForm({ name: "", email: "", message: "" });
  };

  useEffect(() => {
    if (currentStorePage > totalPages) {
      setCurrentStorePage(totalPages);
    }
  }, [currentStorePage, totalPages]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,rgba(201,162,39,0.08),transparent_40%),radial-gradient(circle_at_90%_90%,rgba(35,35,56,0.08),transparent_42%)] text-slate-800">
      <header className="sticky top-0 z-20 border-b border-amber-400/40 bg-gradient-to-br from-slate-900 to-indigo-950 px-[5%] py-3 text-white shadow-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-semibold tracking-wide">Joyería Brillo</h1>
          <nav className="flex flex-wrap items-center gap-2">
            {[
              ["Inicio", "home"],
              ["Tienda", "store"],
              ["Contacto", "contact"],
            ].map(([label, view]) => (
              <button
                key={view}
                type="button"
                className={`rounded-full border px-4 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg ${
                  currentView === view
                    ? "border-amber-300 bg-white/15"
                    : "border-white/35 bg-white/5"
                }`}
                onClick={() => setCurrentView(view)}
              >
                {label}
              </button>
            ))}
          <button
            type="button"
            className="rounded-full border border-white/35 bg-white/5 px-4 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg"
              onClick={() => {
                if (isAdmin) {
                  handleLogout();
                } else {
                  setCurrentView("login");
                  setAuthError("");
                }
              }}
            >
              {isAdmin ? "Cerrar sesión" : "Login"}
            </button>
            {isAdmin && (
              <span className="rounded-full border border-emerald-300/40 bg-emerald-500/20 px-3 py-1 text-xs font-medium">
                Admin activo
              </span>
            )}
          </nav>
        </div>
      </header>

      {currentView === "login" ? (
        <main className="grid min-h-[58vh] place-items-center px-[5%] py-10">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md rounded-2xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur"
          >
            <h2 className="mb-4 text-xl font-semibold">Login administrador</h2>
            <input
              type="email"
              placeholder="Correo"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="mb-3 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm((prev) => ({
                  ...prev,
                  password: e.target.value,
                }))
              }
              className="mb-3 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
              required
            />
            <button
              type="submit"
              className="mb-3 w-full rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white shadow-lg shadow-emerald-700/30 transition hover:bg-emerald-700"
            >
              Entrar
            </button>
            {authError && (
              <small className="mb-3 block text-sm text-rose-600">{authError}</small>
            )}
            <button
              type="button"
              className="w-full rounded-lg bg-slate-600 px-4 py-2 font-semibold text-white transition hover:bg-slate-700"
              onClick={() => setCurrentView("home")}
            >
              Volver al inicio
            </button>
          </form>
        </main>
      ) : currentView === "home" ? (
        <main className="grid min-h-[58vh] place-items-center px-[5%] py-10">
          <div className="grid w-full max-w-6xl gap-5">
            {homeSections.map((section, index) => (
              <section
                key={section.title}
                className="relative grid gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-xl shadow-slate-900/10 lg:grid-cols-[1.1fr_1fr]"
              >
                <div className="absolute left-4 right-4 top-3 border-t border-amber-400/35" />
                <div className={`pt-3 ${index === 1 ? "lg:order-2" : ""}`}>
                  <h2 className="mb-2 text-2xl font-semibold">{section.title}</h2>
                  <p className="leading-relaxed text-slate-600">{section.description}</p>
                </div>
                <img
                  src={section.image}
                  alt={section.title}
                  className={`h-60 w-full rounded-xl object-cover ${index === 1 ? "lg:order-1" : ""}`}
                />
              </section>
            ))}
            <button
              type="button"
              onClick={() => setCurrentView("store")}
              className="w-fit rounded-full bg-slate-900 px-5 py-2 font-semibold text-white shadow-lg transition hover:bg-slate-800"
            >
              Ver tienda
            </button>
          </div>
        </main>
      ) : currentView === "contact" ? (
        <main className="grid min-h-[58vh] place-items-center px-[5%] py-10">
          <section className="relative grid w-full max-w-6xl gap-5 rounded-3xl border border-amber-200/70 bg-gradient-to-br from-white to-amber-50 p-6 shadow-2xl shadow-slate-900/15">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber-700">
                Atencion personalizada
              </p>
              <h2 className="mb-2 mt-1 text-3xl font-semibold">
                Hablemos sobre tu proxima joya
              </h2>
              <p className="text-slate-600">
                Cuentanos que buscas y te asesoramos con opciones segun tu estilo
                y presupuesto.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
              <form
                onSubmit={handleContactSubmit}
                className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/5"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Tu correo"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                    required
                  />
                </div>
                <textarea
                  placeholder="Escribe el tipo de joya, material y presupuesto aproximado"
                  rows={5}
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="min-h-36 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                  required
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white shadow-lg transition hover:bg-slate-800"
                >
                  Enviar consulta
                </button>
                {contactSuccess && (
                  <small className="text-sm text-emerald-700">{contactSuccess}</small>
                )}
              </form>

              <aside className="grid content-start gap-3 rounded-2xl bg-slate-900 p-5 text-amber-50 shadow-xl shadow-slate-950/30">
                <h3 className="text-xl font-semibold">Respuesta rapida por WhatsApp</h3>
                <p className="text-amber-100/85">
                  Si necesitas atencion inmediata, escribenos y te responderemos
                  a la brevedad.
                </p>
                <a
                  href={whatsappLink}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 px-5 py-2 font-semibold text-white shadow-lg shadow-emerald-700/30"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Contactar por WhatsApp"
                >
                  <span aria-hidden="true">
                    💬
                  </span>
                  <span>Escribir por WhatsApp</span>
                </a>
              </aside>
            </div>
          </section>
        </main>
      ) : currentView === "store" ? (
        <main className="mx-auto max-w-7xl px-[5%] py-10">
          {isAdmin && (
            <div className="mb-5 flex justify-end">
              <button
                type="button"
                onClick={addNewCard}
                className="rounded-full bg-slate-900 px-5 py-2 font-semibold text-white shadow-lg transition hover:bg-slate-800"
              >
                + Agregar card
              </button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {paginatedItems.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-xl shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={() => handleImageError(item.id)}
                  className="h-56 w-full object-cover"
                />

                {isAdmin ? (
                  <div className="grid gap-2 p-4">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, "name", e.target.value)}
                      placeholder="Nombre"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                    />
                    <input
                      type="url"
                      value={item.image}
                      onChange={(e) => updateItem(item.id, "image", e.target.value)}
                      placeholder="URL de imagen"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(item.id, e.target.files?.[0])}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-800 file:px-3 file:py-1.5 file:text-white"
                    />
                    <textarea
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, "description", e.target.value)
                      }
                      placeholder="Descripción"
                      className="min-h-24 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                    />
                    <input
                      type="number"
                      min="0"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, "price", e.target.value)}
                      placeholder="Precio"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-200"
                    />
                  </div>
                ) : (
                  <div className="p-4">
                    <h3 className="mb-2 text-lg font-semibold">{item.name}</h3>
                    <p className="mb-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <strong className="text-lg text-slate-900">${item.price}</strong>
                  </div>
                )}
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-7 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentStorePage((prev) => Math.max(1, prev - 1))}
                disabled={currentStorePage === 1}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Anterior
              </button>
              <span className="px-3 text-sm font-medium text-slate-700">
                Página {currentStorePage} de {totalPages}
              </span>
              <button
                type="button"
                onClick={() =>
                  setCurrentStorePage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentStorePage === totalPages}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Siguiente
              </button>
            </div>
          )}
        </main>
      ) : null}
    </div>
  );
}

export default App;
