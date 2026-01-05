import React, { useState, useEffect } from "react";
import { api } from "../../utils/api";
import PayoneerLogo from "../../assets/Payoneer.png";
import BankTransferLogo from "../../assets/Bank-Transfer.png";

import TutorSubscriptionPopup from "./TutorSubscriptionPopup";

export default function TutorDashboard() {
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const [payoutEmail, setPayoutEmail] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [paymentType, setPaymentType] = useState(null);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({
    earned: 0,
    withdrawn: 0,
    pending: 0,
    pendingWithdraw: 0,
    wallet: 0,
  });
  const [upcomingSessions, setUpcomingSessions] = useState([]);

  useEffect(() => {
    // Show popup after 5 seconds on dashboard load, but only once per session/login
    const hasShown = sessionStorage.getItem("tutor_sub_popup_shown");

    if (!hasShown) {
      const timer = setTimeout(() => {
        setShowSubscriptionPopup(true);
        sessionStorage.setItem("tutor_sub_popup_shown", "true");
      }, 5000);

      // We still need to return the cleanup for this specific timer
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // FETCH DASHBOARD STATS AND UPCOMING SESSIONS
    const fetchTutorData = async () => {
      try {
        const [statsRes, sessionsRes] = await Promise.all([
          api.get("/tutor/dashboard"),
          api.get("/tutor/dashboard/upcoming-sessions")
        ]);

        // Handle stats response
        if (statsRes.data) {
          const statsData = statsRes.data.data || statsRes.data;
          if (statsData.stats) {
            setStats({
              earned: statsData.stats.totalEarnings || 0,
              withdrawn: statsData.stats.totalWithdrawn || 0,
              pending: statsData.stats.pendingEarnings || 0,
              pendingWithdraw: statsData.stats.pendingWithdrawals || 0,
              wallet: statsData.stats.walletBalance || 0,
            });
          }
        }

        // Handle upcoming sessions response
        if (sessionsRes.data) {
          const sessionsData = sessionsRes.data.data || sessionsRes.data;
          if (sessionsData.sessions) {
            setUpcomingSessions(sessionsData.sessions);
          }
        }
      } catch (err) {
        console.log("Using mock tutor stats (backend unavailable):", err);
        // FALLBACK TO MOCK DATA
        setStats({
          earned: 12500.00,
          withdrawn: 8000.00,
          pending: 4500.00,
          pendingWithdraw: 0,
          wallet: 4500.00,
        });
      }
    };

    fetchTutorData();
  }, []);

  const closeSubscriptionPopup = () => {
    setShowSubscriptionPopup(false);
  };



  const waveBg =
    "url('data:image/svg+xml;utf8,\
    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"600\" height=\"400\" fill=\"none\">\
      <path d=\"M0 40 Q120 0 240 40 T480 40\" stroke=\"white\" opacity=\"0.15\" stroke-width=\"6\"/>\
      <path d=\"M0 100 Q120 60 240 100 T480 100\" stroke=\"white\" opacity=\"0.13\" stroke-width=\"6\"/>\
      <path d=\"M0 160 Q120 120 240 160 T480 160\" stroke=\"white\" opacity=\"0.11\" stroke-width=\"6\"/>\
      <path d=\"M0 220 Q120 180 240 220 T480 220\" stroke=\"white\" opacity=\"0.09\" stroke-width=\"6\"/>\
    </svg>')";

  const cardStyle = (color1, color2) => ({
    background: `linear-gradient(135deg, ${color1}, ${color2}), ${waveBg}`,
    backgroundSize: "cover",
    backgroundBlendMode: "overlay",
  });

  return (

    <>
      {/* Show Subscription Popup */}
      {showSubscriptionPopup && (
        <TutorSubscriptionPopup onClose={closeSubscriptionPopup} />
      )}

      <div className="min-h-screen overflow-x-hidden bg-white px-6 lg:px-10 py-8">
        {/* rest of your dashboard... */}

        {/* GRID OF 5 BOXES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">

          {/* Earned Income */}
          <div
            className="rounded-xl shadow-lg p-4 h-36 flex flex-col justify-between"
            style={cardStyle("#C5E6FF", "#7CC4FF")}
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow">
              {/* Trophy Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth="1.5"
                stroke="#468BFF" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M8 7h8m-8 0a3 3 0 01-3-3V3h14v1a3 3 0 01-3 3m-8 0v3a4 4 0 008 0V7M7 21h10M9 21v-4h6v4" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-semibold text-white">
                ₹ {stats.earned.toFixed(2)}
              </div>
              <div className="text-xs text-white opacity-90">Earned Income</div>
            </div>
          </div>

          {/* Funds Withdraw */}
          <div
            className="rounded-xl shadow-lg p-4 h-36 flex flex-col justify-between"
            style={cardStyle("#E3C9FF", "#A57BFF")}
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow">
              {/* Arrow Down Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth="1.5"
                stroke="#8A3FFC" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 3v12m0 0l-4-4m4 4l4-4m-7 8h6" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-semibold text-white">₹ {stats.withdrawn.toFixed(2)}
              </div>
              <div className="text-xs text-white opacity-90">Funds Withdraw</div>
            </div>
          </div>

          {/* Pending Amount */}
          <div
            className="rounded-xl shadow-lg p-4 h-36 flex flex-col justify-between"
            style={cardStyle("#FFC9C9", "#FF7F7F")}
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow">
              {/* Clock Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth="1.5"
                stroke="#FF5E73" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 6v6l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-semibold text-white">₹ {stats.pending.toFixed(2)}
              </div>
              <div className="text-xs text-white opacity-90">Pending Amount</div>
            </div>
          </div>

          {/* Pending Withdraw */}
          <div
            className="rounded-xl shadow-lg p-4 h-36 flex flex-col justify-between"
            style={cardStyle("#FFE6B3", "#FFB84D")}
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow">
              {/* Card Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth="1.5"
                stroke="#FF9F1C" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3 7h18v10H3V7zm0 0l9-4 9 4" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-semibold text-white">₹ {stats.pendingWithdraw.toFixed(2)}
              </div>
              <div className="text-xs text-white opacity-90">Pending Withdraw</div>
            </div>
          </div>
          {/* Wallet Funds */}
          <div
            className="rounded-xl shadow-lg p-4 h-36 flex flex-col justify-between"
            style={cardStyle("#C9FFE9", "#7CFFD6")}
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow">
              {/* Wallet Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth="1.5"
                stroke="#2ECC71" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3 7h18v10H3V7zm0 0l9-4 9 4" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-semibold text-white">₹ {stats.wallet.toFixed(2)}
              </div>
              <div className="text-xs text-white opacity-90">Wallet Funds</div>
            </div>
          </div>

        </div>
        {/* ORIGINAL CONTENT BELOW — UNCHANGED */}

        {/* MAIN CARD */}
        <div className="bg-white rounded-2xl p-6 shadow-md border max-w-4xl mx-auto mt-6 mb-10">
          {/* Title */}
          <h2 className="text-xl font-semibold mb-4">Setup payouts methods</h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            {/* PayPal */}
            <div className="bg-[#f7f7f8] rounded-2xl shadow-sm border overflow-hidden">
              <div className="flex justify-center pt-8">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                    className="w-10 h-10"
                    alt="paypal"
                  />
                </div>
              </div>

              <div className="text-center py-6">
                <h3 className="font-semibold text-gray-700">PayPal Balance</h3>
                <p className="text-gray-500 text-sm mt-1">No account added yet</p>
              </div>

              {/* Button */}
              <button
                onClick={() => {
                  setPaymentType("paypal");
                  setOpenModal(true);
                }} className="w-full py-4 bg-[#f2f2f3] border-t text-gray-500 font-small hover:bg-gray-200 transition"
              >
                Setup Account
              </button>
            </div>

            {/* Payoneer */}
            <div className="bg-[#f7f7f8] rounded-2xl shadow-sm border overflow-hidden">
              <div className="flex justify-center pt-8">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow">
                  <img
                    src={PayoneerLogo}
                    className="w-10 h-10 object-contain"
                    alt="Payoneer"
                  />
                </div>
              </div>

              <div className="text-center py-6">
                <h3 className="font-semibold text-gray-700">Payoneer Balance</h3>
                <p className="text-gray-500 text-sm mt-1">No account added yet</p>
              </div>

              {/* Button */}
              <button
                onClick={() => {
                  setPaymentType("payoneer");
                  setOpenModal(true);
                }} className="w-full py-4 bg-[#f2f2f3] border-t text-gray-500 font-small hover:bg-gray-200 transition"
              >
                Setup Account
              </button>
            </div>


            {/* Bank Transfer */}
            <div className="bg-[#f7f7f8] rounded-2xl shadow-sm border overflow-hidden">
              <div className="flex justify-center pt-8">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow">
                  <img
                    src={BankTransferLogo}
                    className="w-10 h-10 object-contain"
                    alt="Bank Transfer"
                  />
                </div>
              </div>

              <div className="text-center py-6">
                <h3 className="font-semibold text-gray-700">Bank Transfer</h3>
                <p className="text-gray-500 text-sm mt-1">No account added yet</p>
              </div>

              {/* Button */}
              <button
                onClick={() => {
                  setPaymentType("bank");
                  setOpenModal(true);
                }} className="w-full py-4 bg-[#f2f2f3] border-t text-gray-500 font-small hover:bg-gray-200 transition"
              >
                Setup Account
              </button>
            </div>

          </div>

          {/* BOTTOM TEXT */}
          <p className="text-center text-gray-500 text-sm mt-6 leading-relaxed px-4">
            Choose any payment method to get your earned amount direct to your account.
            Leaving this empty or unchecked will cause delay or no payments to your account.
            For further info read our detailed{" "}
            <a href="#" className="text-blue-600 underline">Transfer & usage policy.</a>
          </p>
        </div>

        {openModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl relative">

              {/* Close Button */}
              <button
                onClick={() => {
                  setOpenModal(false);
                  setPayoutEmail("");
                  setPaymentType(null);
                }}
                className="absolute top-4 right-4 text-gray-600 text-xl"
              >
                ×
              </button>

              <h3 className="text-l font-semibold mb-5">Setup Account</h3>
              <p className="text-sm text-gray-500 mb-4 capitalize">
                Setting up {paymentType} account
              </p>


              <label className="text-gray-600 font-medium">
                Email <span className="text-red-500">*</span>
              </label>

              <input
                type="email"
                value={payoutEmail}
                onChange={(e) => setPayoutEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full mt-2 p-3 border rounded-xl bg-gray-100 outline-none"
              />

              <button
                disabled={saving}
                onClick={() => {
                  if (!payoutEmail.trim()) {
                    alert("Please enter payout email");
                    return;
                  }

                  setSaving(true);


                  // 🔴 API CALL WILL GO HERE LATER

                  setTimeout(() => {
                    setSaving(false);
                    setOpenModal(false);
                  }, 1500);
                }}
                className="mt-6 w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save & Update"}
              </button>

            </div>
          </div>
        )}

      </div>
    </>
  );
}
