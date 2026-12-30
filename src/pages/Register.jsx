import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  Compass,
  CheckCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function Register() {
  const { language } = useLanguage();
  const isKhmer = language === "km";
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError(
        isKhmer ? "សូមបំពេញព័ត៌មានទាំងអស់។" : "Please fill in all fields.",
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError(
        isKhmer
          ? "អ៊ីមែលមិនត្រឹមត្រូវទេ។"
          : "Please enter a valid email address.",
      );
      return;
    }

    if (formData.password.length < 8) {
      setError(
        isKhmer
          ? "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៨ តួអក្សរ។"
          : "Password must be at least 8 characters.",
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(
        isKhmer ? "ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ។" : "Passwords do not match.",
      );
      return;
    }

    if (!agree) {
      setError(
        isKhmer
          ? "សូមយល់ព្រមតាមលក្ខខណ្ឌ។"
          : "Please agree to the Terms and Conditions.",
      );
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("cambodiaJourneyUsers") || "[]",
    );

    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === formData.email.trim().toLowerCase(),
    );

    if (emailExists) {
      setError(
        isKhmer
          ? "អ៊ីមែលនេះមានគណនីរួចហើយ។"
          : "An account with this email already exists.",
      );
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "cambodiaJourneyUsers",
      JSON.stringify([...users, newUser]),
    );

    setSuccess(
      isKhmer
        ? "បង្កើតគណនីបានជោគជ័យ!"
        : "Your account has been created successfully!",
    );

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setAgree(false);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#F8F7F2] py-16">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
        {/* LEFT IMAGE */}
        <div className="relative hidden min-h-[700px] md:block">
          <img
            src="/images/Ta_Prohm.jpg"
            alt="Ta Prohm temple in Cambodia"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#10271e]/90 via-[#10271e]/30 to-transparent" />

          <div className="absolute bottom-12 left-10 right-10 text-white">
            <div className="mb-5 flex items-center gap-3">
              <Compass size={26} className="text-[#D7B982]" />
              <span className="text-sm font-semibold uppercase tracking-[3px]">
                Cambodia Journey
              </span>
            </div>

            <h2 className="font-[Playfair_Display] text-4xl leading-tight">
              {isKhmer
                ? "ចាប់ផ្តើមដំណើរផ្សងព្រេងរបស់អ្នក"
                : "Start Your Journey Through Cambodia"}
            </h2>

            <p className="mt-5 leading-8 text-white/80">
              {isKhmer
                ? "ស្វែងយល់ពីប្រាសាទ វប្បធម៌ និងភាពស្រស់ស្អាតនៃប្រទេសកម្ពុជា។"
                : "Discover ancient temples, rich culture, beautiful destinations, and unforgettable experiences."}
            </p>
          </div>
        </div>

        {/* REGISTER FORM */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#234638] text-white">
                <UserPlus size={25} />
              </div>

              <h1 className="font-[Playfair_Display] text-3xl font-bold text-[#234638]">
                {isKhmer ? "បង្កើតគណនី" : "Create Account"}
              </h1>

              <p className="mt-3 text-sm text-[#7A827C]">
                {isKhmer
                  ? "ចូលរួមជាមួយ Cambodia Journey"
                  : "Join Cambodia Journey and explore Cambodia."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34483C]">
                  {isKhmer ? "ឈ្មោះពេញ" : "Full Name"}
                </label>

                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    size={19}
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={
                      isKhmer ? "បញ្ចូលឈ្មោះរបស់អ្នក" : "Enter your full name"
                    }
                    className="w-full rounded-lg border border-[#DDE2DA] py-3 pl-12 pr-4 outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34483C]">
                  {isKhmer ? "អ៊ីមែល" : "Email Address"}
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    size={19}
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className="w-full rounded-lg border border-[#DDE2DA] py-3 pl-12 pr-4 outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34483C]">
                  {isKhmer ? "ពាក្យសម្ងាត់" : "Password"}
                </label>

                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    size={19}
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={
                      isKhmer ? "យ៉ាងតិច ៨ តួអក្សរ" : "Minimum 8 characters"
                    }
                    className="w-full rounded-lg border border-[#DDE2DA] py-3 pl-12 pr-12 outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34483C]">
                  {isKhmer ? "បញ្ជាក់ពាក្យសម្ងាត់" : "Confirm Password"}
                </label>

                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    size={19}
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder={
                      isKhmer
                        ? "បញ្ចូលពាក្យសម្ងាត់ម្តងទៀត"
                        : "Re-enter your password"
                    }
                    className="w-full rounded-lg border border-[#DDE2DA] py-3 pl-12 pr-12 outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* TERMS */}
              <label className="flex cursor-pointer items-start gap-3 text-sm text-[#66716A]">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#234638]"
                />

                <span>
                  {isKhmer
                    ? "ខ្ញុំយល់ព្រមតាមលក្ខខណ្ឌ និងគោលការណ៍ឯកជនភាព។"
                    : "I agree to the Terms and Conditions and Privacy Policy."}
                </span>
              </label>

              {/* ERROR */}
              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* SUCCESS */}
              {success && (
                <p className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                  <CheckCircle size={18} />
                  {success}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#234638] py-3.5 font-semibold text-white transition hover:bg-[#183529] hover:shadow-lg"
              >
                <UserPlus size={19} />
                {isKhmer ? "បង្កើតគណនី" : "Create Account"}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-[#727B74]">
              {isKhmer ? "មានគណនីរួចហើយ?" : "Already have an account?"}{" "}
              <Link
                to="/login"
                className="font-semibold text-[#234638] hover:underline"
              >
                {isKhmer ? "ចូលគណនី" : "Login"}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;
