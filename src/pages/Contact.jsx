import { useState } from "react";

import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = isKhmer ? "សូមបញ្ចូលឈ្មោះរបស់អ្នក" : "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = isKhmer ? "សូមបញ្ចូលអ៊ីមែល" : "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = isKhmer
        ? "អ៊ីមែលមិនត្រឹមត្រូវ"
        : "Please enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = isKhmer ? "សូមបញ្ចូលប្រធានបទ" : "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = isKhmer ? "សូមបញ្ចូលសារ" : "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    // Frontend demo: no email is actually sent.
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setErrors({});
  };

  const contactInfo = [
    {
      icon: Mail,
      title: isKhmer ? "អ៊ីមែល" : "Email",
      value: "hello@cambodiajourney.com",
      detail: isKhmer ? "ផ្ញើសារមកកាន់យើង" : "Send us an email",
    },
    {
      icon: Phone,
      title: isKhmer ? "ទូរស័ព្ទ" : "Phone",
      value: "+855 12 345 678",
      detail: isKhmer ? "ទាក់ទងមកយើង" : "Call us anytime",
    },
    {
      icon: MapPin,
      title: isKhmer ? "ទីតាំង" : "Location",
      value: "Cambodia",
      detail: isKhmer ? "ព្រះរាជាណាចក្រកម្ពុជា" : "Kingdom of Wonder",
    },
    {
      icon: Clock,
      title: isKhmer ? "ម៉ោងធ្វើការ" : "Working Hours",
      value: "Monday – Friday",
      detail: "8:00 AM – 5:00 PM",
    },
  ];

  return (
    <main className="bg-[#F8F7F2]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center overflow-hidden bg-[#183529]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/images/Ta_Prohm.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#10271e]/95 to-[#183529]/60" />

        <div className="container relative z-10 py-24 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#D7B982]">
            {isKhmer ? "ទាក់ទងមកយើង" : "GET IN TOUCH"}
          </p>

          <h1 className="font-[Playfair_Display] text-4xl font-semibold text-white sm:text-5xl md:text-6xl">
            {isKhmer
              ? "យើងរីករាយក្នុងការស្តាប់ពីអ្នក"
              : "Let's Start a Conversation"}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
            {isKhmer
              ? "មានសំណួរ ឬចង់ចែករំលែកបទពិសោធន៍ធ្វើដំណើររបស់អ្នក? យើងរីករាយក្នុងការស្តាប់ពីអ្នក។"
              : "Have a question, travel suggestion, or story to share? We would love to hear from you."}
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="container py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* CONTACT INFORMATION */}
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#9A8052]">
              {isKhmer ? "ព័ត៌មានទំនាក់ទំនង" : "CONTACT INFORMATION"}
            </p>

            <h2 className="font-[Playfair_Display] text-3xl font-semibold text-[#234638] md:text-4xl">
              {isKhmer ? "តោះនិយាយគ្នា" : "We'd Love to Hear From You"}
            </h2>

            <p className="mt-5 leading-8 text-[#68736B]">
              {isKhmer
                ? "ក្រុមការងារ Cambodia Journey តែងតែស្វាគមន៍មតិយោបល់ សំណួរ និងគំនិតថ្មីៗរបស់អ្នក។"
                : "Whether you have questions about destinations, want to share your travel experience, or simply want to say hello, our team is here for you."}
            </p>

            <div className="mt-10 space-y-7">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8EDE7] text-[#234638]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#234638]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-medium text-[#39483F]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-[#899189]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SOCIAL MEDIA */}
            <div className="mt-12 border-t border-[#E5E5DC] pt-8">
              <h3 className="font-semibold text-[#234638]">
                {isKhmer ? "តាមដានពួកយើង" : "Follow Our Journey"}
              </h3>

              <div className="mt-5 flex gap-3">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9DED7] font-bold text-[#234638] transition hover:bg-[#234638] hover:text-white"
                >
                  IG
                </a>

                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9DED7] font-bold text-[#234638] transition hover:bg-[#234638] hover:text-white"
                >
                  FB
                </a>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="rounded-2xl border border-[#EAE9E1] bg-white p-6 shadow-sm sm:p-10">
            <h2 className="font-[Playfair_Display] text-2xl font-semibold text-[#234638]">
              {isKhmer ? "ផ្ញើសារមកយើង" : "Send Us a Message"}
            </h2>

            <p className="mt-2 text-sm text-[#899189]">
              {isKhmer
                ? "សូមបំពេញព័ត៌មានខាងក្រោម។"
                : "Fill in the form below and tell us how we can help."}
            </p>

            {submitted && (
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
                <CheckCircle size={21} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">
                    {isKhmer
                      ? "ផ្ញើសារជោគជ័យ!"
                      : "Message submitted successfully!"}
                  </p>
                  <p className="mt-1 text-sm">
                    {isKhmer
                      ? "នេះជាការបង្ហាញសាកល្បង។ មិនទាន់មានការផ្ញើអ៊ីមែលពិតប្រាកដទេ។"
                      : "This is a frontend demo. Your message has not been sent to an email inbox."}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-[#39483F]"
                >
                  {isKhmer ? "ឈ្មោះពេញ" : "Full Name"} *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={
                    isKhmer ? "បញ្ចូលឈ្មោះរបស់អ្នក" : "Enter your full name"
                  }
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-lg border border-[#E1E5DF] bg-[#FCFCFA] px-4 py-3 text-sm outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />

                {errors.name && (
                  <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#39483F]"
                >
                  {isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"} *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-lg border border-[#E1E5DF] bg-[#FCFCFA] px-4 py-3 text-sm outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />

                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-[#39483F]"
                >
                  {isKhmer ? "ប្រធានបទ" : "Subject"} *
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={
                    isKhmer ? "បញ្ចូលប្រធានបទ" : "What is this about?"
                  }
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-lg border border-[#E1E5DF] bg-[#FCFCFA] px-4 py-3 text-sm outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />

                {errors.subject && (
                  <p className="mt-2 text-sm text-red-600">{errors.subject}</p>
                )}
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#39483F]"
                >
                  {isKhmer ? "សាររបស់អ្នក" : "Your Message"} *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={
                    isKhmer
                      ? "សរសេរសាររបស់អ្នកនៅទីនេះ..."
                      : "Write your message here..."
                  }
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-lg border border-[#E1E5DF] bg-[#FCFCFA] px-4 py-3 text-sm outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />

                {errors.message && (
                  <p className="mt-2 text-sm text-red-600">{errors.message}</p>
                )}
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#234638] px-6 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#183529]"
              >
                {isKhmer ? "ផ្ញើសារ" : "Send Message"}
                <Send size={17} />
              </button>

              <p className="text-center text-xs text-[#929B94]">
                {isKhmer
                  ? "សូមអរគុណដែលបានទាក់ទងមកកាន់ Cambodia Journey។"
                  : "Thank you for connecting with Cambodia Journey."}
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
