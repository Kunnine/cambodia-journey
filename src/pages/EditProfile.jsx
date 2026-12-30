import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { UserRound, Mail, Camera, Save, ArrowLeft, X } from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function EditProfile() {
  const { language } = useLanguage();
  const isKhmer = language === "km";
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [profileImage, setProfileImage] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("cambodiaJourneyCurrentUser");

    if (!savedUser) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);

      setUser(parsedUser);
      setFormData({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
      });
      setProfileImage(parsedUser.profileImage || "");
    } catch {
      localStorage.removeItem("cambodiaJourneyCurrentUser");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      general: "",
    }));

    setSuccess("");
  };

  // Upload new profile picture
  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors({
        image: isKhmer
          ? "សូមជ្រើសរើសឯកសាររូបភាព។"
          : "Please select a valid image.",
      });
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors({
        image: isKhmer
          ? "រូបភាពត្រូវមានទំហំតិចជាង 2MB។"
          : "Image must be smaller than 2MB.",
      });
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfileImage(reader.result);
      setErrors((previous) => ({
        ...previous,
        image: "",
      }));
    };

    reader.onerror = () => {
      setErrors((previous) => ({
        ...previous,
        image: "Unable to read this image.",
      }));
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  // Remove profile picture
  const handleRemoveImage = () => {
    setProfileImage("");
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = isKhmer
        ? "សូមបញ្ចូលឈ្មោះរបស់អ្នក។"
        : "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = isKhmer
        ? "សូមបញ្ចូលអ៊ីមែលរបស់អ្នក។"
        : "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = isKhmer
        ? "អ៊ីមែលមិនត្រឹមត្រូវទេ។"
        : "Please enter a valid email address.";
    }

    return newErrors;
  };

  // Save profile changes
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!user) return;

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess("");
      return;
    }

    try {
      const normalizedEmail = formData.email.trim().toLowerCase();

      // Check duplicate email
      const savedUsers = JSON.parse(
        localStorage.getItem("cambodiaJourneyUsers") || "[]",
      );

      const duplicateEmail = savedUsers.some((registeredUser) => {
        const sameUser =
          user.id && registeredUser.id
            ? String(user.id) === String(registeredUser.id)
            : registeredUser.email?.toLowerCase() === user.email?.toLowerCase();

        return (
          !sameUser && registeredUser.email?.toLowerCase() === normalizedEmail
        );
      });

      if (duplicateEmail) {
        setErrors({
          email: isKhmer
            ? "អ៊ីមែលនេះត្រូវបានប្រើរួចហើយ។"
            : "This email address is already registered.",
        });
        return;
      }

      const updatedUser = {
        ...user,
        name: formData.name.trim(),
        email: normalizedEmail,
        profileImage,
      };

      // Update current logged-in user
      localStorage.setItem(
        "cambodiaJourneyCurrentUser",
        JSON.stringify(updatedUser),
      );

      // Update registered users list
      const updatedUsers = savedUsers.map((registeredUser) => {
        const sameUser =
          user.id && registeredUser.id
            ? String(user.id) === String(registeredUser.id)
            : registeredUser.email?.toLowerCase() === user.email?.toLowerCase();

        if (!sameUser) return registeredUser;

        return {
          ...registeredUser,
          name: updatedUser.name,
          email: updatedUser.email,
          profileImage: updatedUser.profileImage,
        };
      });

      localStorage.setItem(
        "cambodiaJourneyUsers",
        JSON.stringify(updatedUsers),
      );

      setUser(updatedUser);
      setSuccess(
        isKhmer
          ? "ព័ត៌មានប្រវត្តិរូបត្រូវបានរក្សាទុកដោយជោគជ័យ!"
          : "Your profile has been updated successfully!",
      );

      setTimeout(() => {
        navigate("/profile");
      }, 1000);
    } catch {
      setErrors({
        general: isKhmer
          ? "មិនអាចរក្សាទុកព័ត៌មានបានទេ។"
          : "Unable to save your changes. Please try again.",
      });
    }
  };

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#F8F7F2]">
      {/* HERO */}
      <section className="relative flex min-h-[240px] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/Ta_Prohm.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F2] via-[#F8F7F2]/90 to-[#F8F7F2]/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 lg:px-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-[#B18439]">
            {isKhmer ? "កែប្រែប្រវត្តិរូប" : "EDIT PROFILE"}
          </p>

          <h1 className="font-[Playfair_Display] text-4xl font-bold text-[#183529] md:text-5xl">
            {isKhmer ? "កែប្រែព័ត៌មានរបស់អ្នក" : "Update Your Profile"}
          </h1>

          <p className="mt-4 text-[#536158]">
            {isKhmer
              ? "ធ្វើបច្ចុប្បន្នភាពព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នក។"
              : "Keep your personal information up to date."}
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="mx-auto max-w-4xl px-5 pb-20">
        <div className="rounded-3xl border border-[#E8DFC9] bg-white p-6 shadow-sm md:p-10">
          <Link
            to="/profile"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#234638] transition hover:text-[#B18439]"
          >
            <ArrowLeft size={18} />
            {isKhmer ? "ត្រឡប់ទៅប្រវត្តិរូប" : "Back to Profile"}
          </Link>

          <div className="mb-8 border-b border-[#E8DFC9] pb-6">
            <h2 className="font-[Playfair_Display] text-2xl font-bold text-[#183529]">
              {isKhmer ? "ព័ត៌មានផ្ទាល់ខ្លួន" : "Personal Information"}
            </h2>

            <p className="mt-2 text-sm text-[#7A827C]">
              {isKhmer
                ? "កែប្រែព័ត៌មានគណនីរបស់អ្នកខាងក្រោម។"
                : "Update your account details below."}
            </p>
          </div>

          {/* PROFILE PHOTO */}
          <div className="mb-10">
            <label className="mb-4 block text-sm font-semibold text-[#34483C]">
              {isKhmer ? "រូបភាពប្រវត្តិរូប" : "Profile Picture"}
            </label>

            <div className="flex flex-wrap items-center gap-6">
              <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#E8DFC9] bg-[#E9EEE8] text-[#234638]">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={48} />
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#183529] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#234638]"
                >
                  <Camera size={17} />
                  {isKhmer ? "ប្តូររូបភាព" : "Upload Photo"}
                </button>

                {profileImage && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="ml-3 inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-800"
                  >
                    <X size={16} />
                    {isKhmer ? "លុប" : "Remove"}
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

                <p className="mt-3 text-xs text-[#929B94]">
                  JPG, PNG or WebP · Maximum 2MB
                </p>

                {errors.image && (
                  <p className="mt-2 text-sm text-red-600">{errors.image}</p>
                )}
              </div>
            </div>
          </div>

          {/* FORM FIELDS */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* FULL NAME */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-[#34483C]"
              >
                {isKhmer ? "ឈ្មោះពេញ" : "Full Name"}
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                />

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#E0E3DA] bg-[#F8F7F2] py-4 pl-12 pr-4 text-[#34483C] outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />
              </div>

              {errors.name && (
                <p className="mt-2 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#34483C]"
              >
                {isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"}
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929B94]"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[#E0E3DA] bg-[#F8F7F2] py-4 pl-12 pr-4 text-[#34483C] outline-none transition focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />
              </div>

              {errors.email && (
                <p className="mt-2 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* GENERAL ERROR */}
            {errors.general && (
              <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                {errors.general}
              </p>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="rounded-xl bg-[#E8F0E6] p-4 text-sm font-medium text-[#315E35]">
                {success}
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex flex-col gap-4 border-t border-[#E8DFC9] pt-7 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#183529] px-6 py-4 font-semibold text-white transition hover:bg-[#234638]"
              >
                <Save size={19} />
                {isKhmer ? "រក្សាទុកការផ្លាស់ប្តូរ" : "Save Changes"}
              </button>

              <Link
                to="/profile"
                className="inline-flex items-center justify-center rounded-xl border border-[#D8DCCF] px-6 py-4 font-semibold text-[#536158] transition hover:bg-[#F8F7F2]"
              >
                {isKhmer ? "បោះបង់" : "Cancel"}
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default EditProfile;
