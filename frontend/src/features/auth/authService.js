import { supabase } from "../../lib/supabase";

// Register a new user
export async function registerUser(name, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        display_name: name
      }
    }
  });

  if (error) {
    throw error;
  }

  return data;
}

// Login an existing user
export async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    throw error;
  }

  return data;
}

// Logout the current user
export async function logoutUser() {
  const { error } = await supabase.auth.signOut({
    scope: "local"
  });

  if (error) {
    throw error;
  }
}

// Request a password reset email
export async function requestPasswordReset(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(
    email,
    {
      redirectTo: `${window.location.origin}/reset-password`
    }
  );

  if (error) {
    throw error;
  }
}

// Update the authenticated user's password
export async function resetPassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  });

  if (error) {
    throw error;
  }

  return data;
}