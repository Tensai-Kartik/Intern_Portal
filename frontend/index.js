async function loadDashboard(email) {
  const app = document.getElementById("app");

  try {
    const response = await fetch(`http://localhost:5000/dashboard-data?email=${email}`);
    const data = await response.json();

    const maxDonation = 30000;
    const progress = Math.min((data.totalDonations || 0) / maxDonation * 100, 100).toFixed(1);

    app.innerHTML = `
      <h1 class="text-2xl font-bold mb-4">Intern Dashboard</h1>
      <div class="bg-white dark:bg-gray-700 p-4 rounded shadow-md">
        <p><strong>Name:</strong> ${data.name || '-'}</p>
        <p><strong>Referral Code:</strong> ${data.referralCode || '-'}</p>
        <p><strong>Total Donations:</strong> ₹${data.totalDonations || 0}</p>
        <div class="mt-2">
          <label>Progress Toward Goal (₹30,000):</label>
          <div class="w-full bg-gray-300 rounded h-4 mt-1">
            <div class="bg-green-500 h-4 rounded" style="width: ${progress}%"></div>
          </div>
          <p class="text-sm mt-1">${progress}% complete</p>
        </div>
        <div id="qrcode" class="mt-4"></div>
      </div>
      <div class="mt-6">
        <h2 class="text-xl font-semibold">Rewards</h2>
        <ul class="list-disc pl-5">
          ${data.rewards.length ? data.rewards.map(r => `<li>${r}</li>`).join('') : `<li>No rewards found.</li>`}
        </ul>
      </div>
      <div class="mt-6">
        <h2 class="text-xl font-semibold">Referrals</h2>
        <ul class="list-disc pl-5">
          ${data.referrals.length ? data.referrals.map(r => `<li>${r}</li>`).join('') : `<li>No referrals found.</li>`}
        </ul>
      </div>
    `;

    QRCode.toCanvas(document.getElementById("qrcode"), "https://yourdomain.com/referral/" + (data.referralCode || ""));
  } catch (err) {
    app.innerHTML = `<p class="text-red-500">Error loading dashboard. Try again.</p>`;
  }
}

function showLoginForm() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="max-w-sm mx-auto mt-20 bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 class="text-xl font-bold mb-4 text-center">Sign In</h2>
      <input type="email" id="email" placeholder="Enter your email" class="w-full p-2 border rounded mb-4 text-black" />
      <button id="loginBtn" class="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded">Sign In</button>
    </div>
  `;

  document.getElementById("loginBtn").addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    if (email) {
      loadDashboard(email);
    } else {
      alert("Please enter your email.");
    }
  });
}

window.onload = showLoginForm;
