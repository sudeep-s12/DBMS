import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// 🔑 Supabase Config
const SUPABASE_URL = "https://uhvujsvfbqydbonbzcm.supabase.co"; 
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVodnVqc3ZmYnFieWRib25iemNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5ODU5NzUsImV4cCI6MjA3MDU2MTk3NX0.7otsnc7YpuDZSfnPSnwNCmVFDbzdYgotHdkvNBAj5fw";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// ✅ Signup
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username, role: "student" }
    }
  });

  if (error) {
    message.textContent = "❌ " + error.message;
  } else {
    message.textContent = "✅ Signup successful! Please check your email.";
    console.log(data);
  }
});

// ✅ Login
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    message.textContent = "❌ " + error.message;
  } else {
    message.textContent = "✅ Login successful! Redirecting...";
    console.log(data);

    // Example: redirect to dashboard
    setTimeout(() => {
      window.location.href = "student-dashboard.html";
    }, 1500);
  }
});

// ✅ Tab switch (Login / Signup)
document.getElementById("loginTab").addEventListener("click", () => {
  loginForm.style.display = "block";
  signupForm.style.display = "none";
});

document.getElementById("signupTab").addEventListener("click", () => {
  signupForm.style.display = "block";
  loginForm.style.display = "none";
});
