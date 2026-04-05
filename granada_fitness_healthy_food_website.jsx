export default function GranadaHealthyFoodWebsite() {
  const menuItems = [
    {
      name: "Chicken Rice Bowl",
      calories: "420 kcal",
      protein: "35g protein",
      price: "Rp38.000",
      desc: "Nasi merah, grilled chicken, sayur segar, dan saus rendah lemak.",
    },
    {
      name: "Salmon Fit Plate",
      calories: "450 kcal",
      protein: "32g protein",
      price: "Rp58.000",
      desc: "Salmon panggang, kentang panggang, brokoli, dan lemon butter light.",
    },
    {
      name: "Beef Clean Meal",
      calories: "480 kcal",
      protein: "34g protein",
      price: "Rp52.000",
      desc: "Daging sapi pilihan, nasi putih, mix veggie, dan sambal sehat.",
    },
    {
      name: "Low Carb Salad",
      calories: "280 kcal",
      protein: "24g protein",
      price: "Rp34.000",
      desc: "Lettuce, telur, dada ayam, alpukat, dan dressing yogurt.",
    },
    {
      name: "Granada Detox Juice",
      calories: "110 kcal",
      protein: "Fresh drink",
      price: "Rp22.000",
      desc: "Campuran nanas, apel, lemon, dan mint untuk refresh harian.",
    },
    {
      name: "Protein Smoothie",
      calories: "250 kcal",
      protein: "27g protein",
      price: "Rp30.000",
      desc: "Banana, whey protein, oats, peanut butter, dan susu rendah lemak.",
    },
  ];

  const packages = [
    {
      title: "Paket Harian",
      price: "Mulai Rp34.000",
      features: ["1 menu sehat", "Info kalori", "Fresh daily", "Cocok untuk after workout"],
    },
    {
      title: "Paket Mingguan",
      price: "Mulai Rp225.000",
      features: ["6–7 meal plan", "Hemat budget", "Bisa pilih high protein / low carb", "Prioritas order"],
    },
    {
      title: "Paket Bulanan",
      price: "Mulai Rp850.000",
      features: ["Meal prep terjadwal", "Konsultasi basic goal", "Menu bervariasi", "Cocok untuk member transformasi"],
    },
  ];

  const benefits = [
    "Menu sehat dengan rasa enak dan tetap cocok di lidah Indonesia",
    "Tersedia pilihan fat loss, muscle gain, dan maintenance",
    "Informasi kalori dan protein jelas di setiap menu",
    "Bisa bundling dengan program member Granada Fitness",
    "Praktis untuk member gym, PT, dan pelanggan umum",
    "Siap untuk dine-in, takeaway, dan pre-order",
  ];

  const testimonials = [
    {
      name: "Rani, Member Gym",
      text: "Sejak rutin order healthy food Granada, diet saya lebih teratur dan nggak bingung cari makan setelah latihan.",
    },
    {
      name: "Fajar, Personal Training Client",
      text: "Menu high protein-nya membantu banget buat jaga pola makan. Rasanya enak, nggak seperti makanan diet biasa.",
    },
    {
      name: "Dewi, Pelanggan Umum",
      text: "Saya bukan member gym, tapi tetap suka order karena porsinya pas dan lebih sehat buat makan siang kantor.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-cyan-700">Granada Fitness</h1>
            <p className="text-sm text-slate-500">Healthy Food</p>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#home" className="hover:text-cyan-700">Home</a>
            <a href="#about" className="hover:text-cyan-700">Tentang</a>
            <a href="#menu" className="hover:text-cyan-700">Menu</a>
            <a href="#packages" className="hover:text-cyan-700">Paket</a>
            <a href="#contact" className="hover:text-cyan-700">Kontak</a>
          </nav>
          <a
            href="https://wa.me/6281234567890"
            className="rounded-2xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-cyan-700"
          >
            Order Sekarang
          </a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-emerald-50" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <span className="mb-4 w-fit rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
              Eat Clean • Train Strong • Stay Healthy
            </span>
            <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Healthy Food untuk Gaya Hidup Aktif bersama <span className="text-cyan-700">Granada Fitness</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Nikmati makanan sehat, tinggi protein, dan praktis untuk mendukung program fat loss, muscle gain, dan hidup lebih bugar setiap hari.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="rounded-2xl bg-cyan-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-cyan-700"
              >
                Lihat Menu
              </a>
              <a
                href="#packages"
                className="rounded-2xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:border-cyan-600 hover:text-cyan-700"
              >
                Lihat Paket
              </a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              <div className="rounded-2xl border bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-cyan-700">100%</p>
                <p className="text-sm text-slate-500">Fresh Daily</p>
              </div>
              <div className="rounded-2xl border bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-cyan-700">High</p>
                <p className="text-sm text-slate-500">Protein Options</p>
              </div>
              <div className="rounded-2xl border bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-cyan-700">Fast</p>
                <p className="text-sm text-slate-500">Pre-order Service</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[28px] bg-cyan-600 p-6 text-white shadow-2xl">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Best Seller</p>
              <h3 className="mt-3 text-2xl font-bold">Chicken Rice Bowl</h3>
              <p className="mt-3 text-cyan-50">Menu favorit member untuk makan siang sehat setelah workout.</p>
              <div className="mt-6 space-y-2 text-sm">
                <p>• 420 kcal</p>
                <p>• 35g protein</p>
                <p>• Rp38.000</p>
              </div>
            </div>
            <div className="rounded-[28px] border bg-white p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Healthy Combo</p>
              <h3 className="mt-3 text-2xl font-bold">Meal Plan Mingguan</h3>
              <p className="mt-3 text-slate-600">Solusi praktis untuk jaga pola makan tanpa ribet masak setiap hari.</p>
              <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-700">
                Cocok untuk program penurunan berat badan, pembentukan otot, dan maintenance.
              </div>
            </div>
            <div className="rounded-[28px] border bg-white p-6 shadow-xl md:col-span-2">
              <h3 className="text-xl font-bold">Kenapa pilih Granada Fitness Healthy Food?</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {benefits.map((item) => (
                  <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Tentang Kami</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Sehat bukan cuma latihan, tapi juga pola makan yang tepat</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Granada Fitness Healthy Food hadir untuk membantu member dan pelanggan umum mendapatkan pilihan makan yang lebih sehat, praktis, dan tetap nikmat. Kami percaya hasil latihan akan lebih optimal jika didukung asupan yang tepat.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Dengan menu yang disusun untuk kebutuhan aktif, kami menghadirkan kombinasi protein, karbohidrat, serat, dan cita rasa yang pas untuk rutinitas harian Anda.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-900 p-6 text-white shadow-xl">
              <h3 className="text-xl font-bold">Fat Loss</h3>
              <p className="mt-3 text-slate-300">Menu rendah kalori dengan rasa tetap enak dan mengenyangkan.</p>
            </div>
            <div className="rounded-[28px] bg-cyan-600 p-6 text-white shadow-xl">
              <h3 className="text-xl font-bold">Muscle Gain</h3>
              <p className="mt-3 text-cyan-50">Pilihan high protein untuk dukung pembentukan dan pemulihan otot.</p>
            </div>
            <div className="rounded-[28px] border bg-white p-6 shadow-xl">
              <h3 className="text-xl font-bold">Maintenance</h3>
              <p className="mt-3 text-slate-600">Porsi seimbang untuk menjaga kebugaran dan energi harian.</p>
            </div>
            <div className="rounded-[28px] border bg-emerald-50 p-6 shadow-xl">
              <h3 className="text-xl font-bold text-emerald-700">Lifestyle</h3>
              <p className="mt-3 text-emerald-700">Cocok untuk kantor, keluarga, dan siapa pun yang ingin makan lebih sehat.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Menu Pilihan</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Menu sehat favorit Granada</h2>
            </div>
            <p className="max-w-2xl text-slate-600">
              Semua menu dapat disesuaikan dengan kebutuhan program makan sehat, mulai dari high protein, low carb, hingga balanced meal.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {menuItems.map((item) => (
              <div key={item.name} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700">{item.price}</span>
                </div>
                <p className="mt-4 text-slate-600">{item.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{item.calories}</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700">{item.protein}</span>
                </div>
                <button className="mt-6 w-full rounded-2xl bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-cyan-700">
                  Pesan Menu
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Paket Healthy Food</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Pilih paket sesuai kebutuhan Anda</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Tersedia paket harian, mingguan, dan bulanan yang cocok untuk member gym, peserta personal training, maupun pelanggan umum.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.title}
              className={`rounded-[30px] p-8 shadow-xl ${idx === 1 ? "bg-cyan-600 text-white" : "border bg-white"}`}
            >
              <h3 className="text-2xl font-bold">{pkg.title}</h3>
              <p className={`mt-4 text-3xl font-extrabold ${idx === 1 ? "text-white" : "text-cyan-700"}`}>{pkg.price}</p>
              <div className="mt-6 space-y-3">
                {pkg.features.map((feature) => (
                  <div
                    key={feature}
                    className={`rounded-2xl px-4 py-3 text-sm ${idx === 1 ? "bg-white/15 text-cyan-50" : "bg-slate-50 text-slate-700"}`}
                  >
                    {feature}
                  </div>
                ))}
              </div>
              <button
                className={`mt-8 w-full rounded-2xl px-5 py-3 font-semibold ${idx === 1 ? "bg-white text-cyan-700 hover:bg-slate-100" : "bg-slate-900 text-white hover:bg-cyan-700"}`}
              >
                Pilih Paket
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Nutrition Goals</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Bantu capai target tubuh Anda lebih konsisten</h2>
              <p className="mt-6 max-w-xl text-slate-300 leading-8">
                Makan sehat yang konsisten akan mendukung performa latihan, pemulihan, dan hasil transformasi. Healthy food dari Granada dirancang untuk menjadi partner terbaik program fitness Anda.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
                <h3 className="text-lg font-bold">Before Workout</h3>
                <p className="mt-3 text-sm text-slate-300">Pilihan menu dengan energi cukup untuk bantu performa latihan.</p>
              </div>
              <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
                <h3 className="text-lg font-bold">After Workout</h3>
                <p className="mt-3 text-sm text-slate-300">Menu recovery tinggi protein untuk bantu pemulihan otot.</p>
              </div>
              <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
                <h3 className="text-lg font-bold">Office Lunch</h3>
                <p className="mt-3 text-sm text-slate-300">Praktis, sehat, dan tetap mengenyangkan untuk aktivitas kerja.</p>
              </div>
              <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
                <h3 className="text-lg font-bold">Diet Support</h3>
                <p className="mt-3 text-sm text-slate-300">Porsi dan komposisi lebih terkontrol untuk program diet harian.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Testimoni</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Apa kata pelanggan kami</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[28px] border bg-white p-6 shadow-lg">
              <p className="text-lg leading-8 text-slate-600">“{item.text}”</p>
              <p className="mt-6 font-bold text-slate-900">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-cyan-600 to-emerald-500 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-5xl">Siap mulai hidup lebih sehat bersama Granada Fitness Healthy Food?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-cyan-50">
            Pesan sekarang untuk kebutuhan harian, mingguan, atau bundling dengan program fitness Anda.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/6281234567890"
              className="rounded-2xl bg-white px-6 py-3 font-semibold text-cyan-700 shadow-lg hover:bg-slate-100"
            >
              Hubungi via WhatsApp
            </a>
            <a
              href="#contact"
              className="rounded-2xl border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Lihat Kontak
            </a>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-cyan-700">Granada Fitness Healthy Food</h3>
            <p className="mt-4 max-w-md leading-8 text-slate-600">
              Solusi makan sehat, praktis, dan lezat untuk mendukung gaya hidup aktif, fitness, dan pola hidup lebih baik setiap hari.
            </p>
          </div>
          <div>
            <h4 className="font-bold">Navigasi</h4>
            <div className="mt-4 space-y-3 text-slate-600">
              <a href="#home" className="block hover:text-cyan-700">Home</a>
              <a href="#about" className="block hover:text-cyan-700">Tentang</a>
              <a href="#menu" className="block hover:text-cyan-700">Menu</a>
              <a href="#packages" className="block hover:text-cyan-700">Paket</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold">Kontak</h4>
            <div className="mt-4 space-y-3 text-slate-600">
              <p>WhatsApp: 0812-3456-7890</p>
              <p>Instagram: @granadafitness</p>
              <p>Email: info@granadafitness.com</p>
              <p>Alamat: Isi alamat Granada Fitness di sini</p>
            </div>
          </div>
        </div>
        <div className="border-t px-6 py-5 text-center text-sm text-slate-500">
          © 2026 Granada Fitness Healthy Food. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
