import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  UserRound,
  Mail,
  CalendarDays,
  MapPin,
  Pencil,
  LogOut,
  Camera,
  CheckCircle2,
  Info,
  LockKeyhole,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function Profile() {
  const { language } = useLanguage();
  const isKhmer = language === "km";
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(null);
  const [profileImage, setProfileImage] = useState("");
  const [imageError, setImageError] = useState("");

  // Load current user
  useEffect(() => {
    const savedUser = localStorage.getItem("cambodiaJourneyCurrentUser");

    if (!savedUser) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);

      setUser(parsedUser);
      setProfileImage(parsedUser.profileImage || "");
    } catch {
      localStorage.removeItem("cambodiaJourneyCurrentUser");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Upload profile picture
  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file || !user) return;

    setImageError("");

    if (!file.type.startsWith("image/")) {
      setImageError(
        isKhmer ? "សូមជ្រើសរើសឯកសាររូបភាព។" : "Please select a valid image.",
      );

      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError(
        isKhmer
          ? "រូបភាពត្រូវមានទំហំតិចជាង 2MB។"
          : "Image must be smaller than 2MB.",
      );

      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const updatedUser = {
          ...user,
          profileImage: reader.result,
        };

        const users = JSON.parse(
          localStorage.getItem("cambodiaJourneyUsers") || "[]",
        );

        const updatedUsers = users.map((item) =>
          String(item.id) === String(user.id)
            ? {
                ...item,
                profileImage: reader.result,
              }
            : item,
        );

        localStorage.setItem(
          "cambodiaJourneyUsers",
          JSON.stringify(updatedUsers),
        );

        localStorage.setItem(
          "cambodiaJourneyCurrentUser",
          JSON.stringify(updatedUser),
        );

        setUser(updatedUser);
        setProfileImage(reader.result);
        setImageError("");
      } catch {
        setImageError(
          isKhmer
            ? "មិនអាចរក្សាទុករូបភាពបានទេ។"
            : "Unable to save the image. Try a smaller picture.",
        );
      }
    };

    reader.onerror = () => {
      setImageError(
        isKhmer ? "មិនអាចអានរូបភាពនេះបានទេ។" : "Unable to read this image.",
      );
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  // Remove profile picture
  const handleRemoveImage = () => {
    if (!user) return;

    try {
      const updatedUser = {
        ...user,
        profileImage: "",
      };

      const users = JSON.parse(
        localStorage.getItem("cambodiaJourneyUsers") || "[]",
      );

      const updatedUsers = users.map((item) =>
        String(item.id) === String(user.id)
          ? {
              ...item,
              profileImage: "",
            }
          : item,
      );

      localStorage.setItem(
        "cambodiaJourneyUsers",
        JSON.stringify(updatedUsers),
      );

      localStorage.setItem(
        "cambodiaJourneyCurrentUser",
        JSON.stringify(updatedUser),
      );

      setUser(updatedUser);
      setProfileImage("");
      setImageError("");
    } catch {
      setImageError(
        isKhmer
          ? "មិនអាចធ្វើបច្ចុប្បន្នភាពប្រវត្តិរូបបានទេ។"
          : "Unable to update your profile.",
      );
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("cambodiaJourneyCurrentUser");
    navigate("/login");
  };

  if (!user) return null;

  // Format member since date
  const formattedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(isKhmer ? "km-KH" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : isKhmer
      ? "មិនមានព័ត៌មាន"
      : "Not available";

  // Account information
  const accountItems = [
    {
      icon: UserRound,
      label: isKhmer ? "ឈ្មោះពេញ" : "Full Name",
      value: user.name || "Not available",
    },
    {
      icon: Mail,
      label: isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address",
      value: user.email || "Not available",
    },
    {
      icon: CalendarDays,
      label: isKhmer ? "ថ្ងៃចូលជាសមាជិក" : "Member Since",
      value: formattedDate,
    },
    {
      icon: MapPin,
      label: isKhmer ? "វេទិកា" : "Platform",
      value: "Cambodia Journey",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F2]">
      {/* PROFILE HERO */}
      <section className="relative flex min-h-[270px] items-center overflow-hidden bg-[#234638] md:min-h-[300px]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/Ta_Prohm.jpg')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F2] via-[#F8F7F2]/90 to-[#F8F7F2]/20" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 lg:px-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#B18439]">
              {isKhmer ? "ប្រវត្តិរូប" : "MY PROFILE"}
            </span>

            <span className="h-[2px] w-20 bg-[#B18439]" />
          </div>

          <h1 className="max-w-2xl font-[Playfair_Display] text-4xl font-bold leading-tight text-[#183529] md:text-5xl">
            {isKhmer ? "គណនីផ្ទាល់ខ្លួនរបស់អ្នក" : "Your Personal Account"}
          </h1>

          <p className="mt-4 max-w-xl text-base text-[#536158] md:text-lg">
            {isKhmer
              ? "មើល និងគ្រប់គ្រងព័ត៌មានគណនីរបស់អ្នក។"
              : "View and manage your account information."}
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 pb-16 lg:px-8">
        {/* PROFILE CARD */}
        <div className="rounded-3xl border border-[#E8DFC9] bg-white p-6 shadow-[0_8px_30px_rgba(35,70,56,0.08)] md:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.48fr]">
            {/* USER PROFILE */}
            <div className="flex flex-col items-center gap-7 sm:flex-row">
              {/* PROFILE PHOTO */}
              <div className="relative shrink-0">
                <div className="h-36 w-36 overflow-hidden rounded-full border-[5px] border-white bg-[#E9EEE8] shadow-[0_4px_18px_rgba(0,0,0,0.12)] md:h-40 md:w-40">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="User profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#234638]">
                      <UserRound size={68} strokeWidth={1.2} />
                    </div>
                  )}
                </div>

                {/* CAMERA BUTTON */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload profile picture"
                  title="Change profile picture"
                  className="absolute bottom-2 right-2 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#183529] text-white shadow-md transition hover:scale-105 hover:bg-[#B18439]"
                >
                  <Camera size={21} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* USER DETAILS */}
              <div className="min-w-0 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  <h2 className="font-[Playfair_Display] text-3xl font-bold text-[#183529] md:text-4xl">
                    {user.name}
                  </h2>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0E6] px-3 py-1.5 text-xs font-semibold text-[#315E35]">
                    <CheckCircle2 size={15} />
                    {isKhmer ? "សមាជិក" : "Member"}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-center gap-3 text-[#536158] sm:justify-start">
                  <Mail size={21} className="shrink-0 text-[#234638]" />

                  <span className="break-all text-sm md:text-base">
                    {user.email}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-center gap-3 text-[#536158] sm:justify-start">
                  <CalendarDays size={21} className="shrink-0 text-[#234638]" />

                  <span className="text-sm md:text-base">
                    {isKhmer ? "ចូលជាសមាជិកនៅ" : "Joined on"} {formattedDate}
                  </span>
                </div>

                {/* IMAGE ERROR */}
                {imageError && (
                  <p className="mt-4 text-sm text-red-600">{imageError}</p>
                )}

                {/* IMAGE ACTIONS */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                  {profileImage && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="text-xs font-semibold text-red-600 transition hover:text-red-800"
                    >
                      {isKhmer ? "លុបរូបភាព" : "Remove Photo"}
                    </button>
                  )}

                  <span className="text-xs text-[#929B94]">
                    JPG, PNG or WebP · Max 2MB
                  </span>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-4 border-t border-[#E8DFC9] pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {/* EDIT PROFILE */}
              <Link
                to="/profile/edit"
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#183529] px-6 py-4 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#234638]"
              >
                <Pencil size={19} />
                {isKhmer ? "កែប្រែប្រវត្តិរូប" : "Edit Profile"}
              </Link>

              {/* CHANGE PASSWORD */}
              <Link
                to="/change-password"
                className="flex items-center justify-center gap-3 rounded-2xl border border-[#234638] px-6 py-4 font-semibold text-[#234638] transition hover:bg-[#F8F7F2]"
              >
                <LockKeyhole size={19} />
                {isKhmer ? "ផ្លាស់ប្តូរពាក្យសម្ងាត់" : "Change Password"}
              </Link>

              {/* LOGOUT */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-center gap-3 rounded-2xl border border-[#C98B70] px-6 py-4 font-semibold text-[#B54737] transition hover:bg-[#FFF5F1]"
              >
                <LogOut size={19} />
                {isKhmer ? "ចាកចេញ" : "Logout"}
              </button>
            </div>
          </div>
        </div>

        {/* ACCOUNT INFORMATION */}
        <div className="mt-12">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-9 w-1.5 rounded-full bg-[#B18439]" />

            <h2 className="font-[Playfair_Display] text-2xl font-bold text-[#183529] md:text-3xl">
              {isKhmer ? "ព័ត៌មានគណនី" : "Account Information"}
            </h2>

            <div className="hidden h-px flex-1 bg-[#D9CBAA] sm:block" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {accountItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex min-h-[105px] items-center gap-5 rounded-2xl border border-[#E8DFC9] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md md:p-6"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#183529] text-white">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-[#777F78]">{item.label}</p>

                    <p className="mt-1 break-words font-[Playfair_Display] text-lg font-semibold text-[#183529]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* WELCOME MESSAGE */}
        <div className="mt-8 flex items-start gap-4 rounded-2xl bg-[#EBEBD7] px-5 py-5 md:items-center md:px-8">
          <Info size={23} className="mt-0.5 shrink-0 text-[#234638] md:mt-0" />

          <p className="text-sm leading-7 text-[#34483C] md:text-base">
            {isKhmer
              ? "សូមអរគុណដែលបានចូលរួមជាមួយ Cambodia Journey។ បន្តស្វែងយល់ពីប្រទេសកម្ពុជាជាមួយពួកយើង!"
              : "Thank you for being part of Cambodia Journey. Keep exploring Cambodia with us!"}{" "}
            💛
          </p>
        </div>
      </section>
    </main>
  );
}

export default Profile;
