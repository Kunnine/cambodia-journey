import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Compass,
  LogIn,
  CheckCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function Login() {
  const { language } = useLanguage();
  const isKhmer = language === "km";
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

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

    if (!formData.email.trim() || !formData.password) {
      setError(
        isKhmer
          ? "សូមបំពេញអ៊ីមែល និងពាក្យសម្ងាត់។"
          : "Please enter your email and password.",
      );
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("cambodiaJourneyUsers") || "[]",
    );

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === formData.email.trim().toLowerCase() &&
        item.password === formData.password,
    );

    if (!user) {
      setError(
        isKhmer
          ? "អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។"
          : "Invalid email or password.",
      );
      return;
    }

    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    localStorage.setItem("cambodiaJourneyCurrentUser", JSON.stringify(session));

    setSuccess(
      isKhmer ? "ចូលគណនីបានជោគជ័យ!" : "Login successful! Welcome back.",
    );

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-5 py-16">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
        {/* LEFT IMAGE */}
        <div className="relative hidden min-h-[650px] md:block">
          <img
            src="/images/Ta_Prohm.jpg"
            alt="Ta Prohm temple Cambodia"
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
                ? "សូមស្វាគមន៍មកកាន់ដំណើរផ្សងព្រេងរបស់អ្នក"
                : "Welcome Back to Your Journey"}
            </h2>

            <p className="mt-5 leading-8 text-white/80">
              {isKhmer
                ? "បន្តស្វែងយល់ពីសម្រស់ និងវប្បធម៌ដ៏អស្ចារ្យនៃប្រទេសកម្ពុជា។"
                : "Continue discovering the beauty, culture, and unforgettable destinations of Cambodia."}
            </p>
          </div>
        </div>

        {/* LOGIN FORM */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-md">
            <div className="mb-10 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#234638] text-white">
                <LogIn size={25} />
              </div>

              <h1 className="font-[Playfair_Display] text-3xl font-bold text-[#234638]">
                {isKhmer ? "ចូលគណនី" : "Welcome Back"}
              </h1>

              <p className="mt-3 text-sm text-[#7A827C]">
                {isKhmer
                  ? "ចូលគណនីដើម្បីបន្តដំណើររបស់អ្នក។"
                  : "Sign in to continue your Cambodia Journey."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34483C]">
                  {isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"}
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
                      isKhmer ? "បញ្ចូលពាក្យសម្ងាត់" : "Enter your password"
                    }
                    className="w-full rounded-lg border border-[#DDE2DA] py-3 pl-12 pr-12 outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* REMEMBER + FORGOT */}
              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-[#66716A]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-[#234638]"
                  />
                  {isKhmer ? "ចងចាំខ្ញុំ" : "Remember me"}
                </label>

                <Link
                  to="/forgot-password"
                  className="font-semibold text-[#234638] hover:underline"
                >
                  {isKhmer ? "ភ្លេចពាក្យសម្ងាត់?" : "Forgot password?"}
                </Link>
              </div>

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

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#234638] py-3.5 font-semibold text-white transition hover:bg-[#183529] hover:shadow-lg"
              >
                <LogIn size={19} />
                {isKhmer ? "ចូលគណនី" : "Sign In"}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-[#727B74]">
              {isKhmer ? "មិនទាន់មានគណនី?" : "Don't have an account?"}{" "}
              <Link
                to="/register"
                className="font-semibold text-[#234638] hover:underline"
              >
                {isKhmer ? "ចុះឈ្មោះ" : "Create Account"}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
