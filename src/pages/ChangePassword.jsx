import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  Save,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function ChangePassword() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [currentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cambodiaJourneyCurrentUser"));
    } catch {
      return null;
    }
  });

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError(
        isKhmer ? "សូមបំពេញព័ត៌មានទាំងអស់។" : "Please fill in all fields.",
      );
      return;
    }

    if (newPassword.length < 8) {
      setError(
        isKhmer
          ? "ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៨ តួអក្សរ។"
          : "New password must be at least 8 characters.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(
        isKhmer
          ? "ការបញ្ជាក់ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ។"
          : "New passwords do not match.",
      );
      return;
    }

    if (currentPassword === newPassword) {
      setError(
        isKhmer
          ? "ពាក្យសម្ងាត់ថ្មីត្រូវតែខុសពីពាក្យសម្ងាត់ចាស់។"
          : "New password must be different from the current password.",
      );
      return;
    }

    try {
      const users = JSON.parse(
        localStorage.getItem("cambodiaJourneyUsers") || "[]",
      );

      const userIndex = users.findIndex(
        (user) => String(user.id) === String(currentUser.id),
      );

      if (userIndex === -1) {
        setError(
          isKhmer
            ? "រកមិនឃើញគណនីរបស់អ្នកទេ។"
            : "Your account could not be found.",
        );
        return;
      }

      if (users[userIndex].password !== currentPassword) {
        setError(
          isKhmer
            ? "ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវទេ។"
            : "Your current password is incorrect.",
        );
        return;
      }

      users[userIndex] = {
        ...users[userIndex],
        password: newPassword,
      };

      localStorage.setItem("cambodiaJourneyUsers", JSON.stringify(users));

      setSuccess(
        isKhmer
          ? "ពាក្យសម្ងាត់របស់អ្នកត្រូវបានផ្លាស់ប្តូរដោយជោគជ័យ។"
          : "Your password has been changed successfully.",
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/profile");
      }, 1200);
    } catch {
      setError(
        isKhmer
          ? "មានបញ្ហាក្នុងការរក្សាទុក។ សូមព្យាយាមម្តងទៀត។"
          : "Something went wrong. Please try again.",
      );
    }
  };

  if (!currentUser) {
    return (
      <main className="min-h-screen bg-[#F8F7F2] px-6 py-24 text-center">
        <h1 className="mb-4 font-serif text-3xl text-[#234638]">
          {isKhmer ? "សូមចូលគណនី" : "Login Required"}
        </h1>

        <p className="mb-8 text-[#707A72]">
          {isKhmer
            ? "សូមចូលគណនីដើម្បីផ្លាស់ប្តូរពាក្យសម្ងាត់។"
            : "Please log in to change your password."}
        </p>

        <Link
          to="/login"
          className="inline-block rounded-full bg-[#234638] px-8 py-3 text-white"
        >
          {isKhmer ? "ចូលគណនី" : "Login"}
        </Link>
      </main>
    );
  }

  const passwordFields = [
    {
      label: isKhmer ? "ពាក្យសម្ងាត់បច្ចុប្បន្ន" : "Current Password",
      value: currentPassword,
      setter: setCurrentPassword,
      visible: showCurrent,
      toggle: () => setShowCurrent(!showCurrent),
    },
    {
      label: isKhmer ? "ពាក្យសម្ងាត់ថ្មី" : "New Password",
      value: newPassword,
      setter: setNewPassword,
      visible: showNew,
      toggle: () => setShowNew(!showNew),
    },
    {
      label: isKhmer ? "បញ្ជាក់ពាក្យសម្ងាត់ថ្មី" : "Confirm New Password",
      value: confirmPassword,
      setter: setConfirmPassword,
      visible: showConfirm,
      toggle: () => setShowConfirm(!showConfirm),
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/profile"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#234638] hover:text-[#B18A55]"
        >
          <ArrowLeft size={18} />
          {isKhmer ? "ត្រឡប់ទៅប្រវត្តិរូប" : "Back to Profile"}
        </Link>

        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B18A55]">
            {isKhmer ? "សុវត្ថិភាពគណនី" : "Account Security"}
          </p>

          <h1 className="mb-3 font-serif text-4xl text-[#234638] md:text-5xl">
            {isKhmer ? "ផ្លាស់ប្តូរពាក្យសម្ងាត់" : "Change Password"}
          </h1>

          <p className="text-[#707A72]">
            {isKhmer
              ? "ប្រើពាក្យសម្ងាត់ដែលមានសុវត្ថិភាពសម្រាប់គណនីរបស់អ្នក។"
              : "Keep your account secure with a strong password."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#E8E5DC] bg-white p-6 shadow-sm md:p-10"
        >
          {passwordFields.map((field, index) => (
            <div className="mb-6" key={field.label}>
              <label className="mb-2 block text-sm font-semibold text-[#24332B]">
                {field.label}
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E8E5DC] px-4">
                <LockKeyhole size={20} className="shrink-0 text-[#B18A55]" />

                <input
                  type={field.visible ? "text" : "password"}
                  value={field.value}
                  onChange={(e) => field.setter(e.target.value)}
                  placeholder={
                    isKhmer ? "បញ្ចូលពាក្យសម្ងាត់" : "Enter password"
                  }
                  autoComplete={
                    index === 0 ? "current-password" : "new-password"
                  }
                  className="w-full bg-transparent py-4 text-[#24332B] outline-none"
                />

                <button
                  type="button"
                  onClick={field.toggle}
                  className="text-[#707A72] hover:text-[#234638]"
                  aria-label={field.visible ? "Hide password" : "Show password"}
                >
                  {field.visible ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          ))}

          <p className="mb-6 text-xs text-[#707A72]">
            {isKhmer
              ? "ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៨ តួអក្សរ។"
              : "Your new password must contain at least 8 characters."}
          </p>

          {error && (
            <div className="mb-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-start gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
              <CheckCircle2 size={18} className="shrink-0" />
              <p>{success}</p>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#234638] px-6 py-4 font-semibold text-white transition hover:bg-[#183529]"
            >
              <Save size={18} />
              {isKhmer ? "រក្សាទុកពាក្យសម្ងាត់" : "Update Password"}
            </button>

            <Link
              to="/profile"
              className="rounded-full border border-[#234638] px-6 py-4 text-center font-semibold text-[#234638] transition hover:bg-[#F8F7F2]"
            >
              {isKhmer ? "បោះបង់" : "Cancel"}
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

export default ChangePassword;
