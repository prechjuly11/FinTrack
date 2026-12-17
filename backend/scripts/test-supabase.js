const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

async function testSupabase() {
  try {
    const response = await fetch(
      `${supabaseUrl}/auth/v1/settings`,
      {
        headers: {
          apikey: supabaseKey,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    console.log("Successfully connected to Supabase!");
  } catch (error) {
    console.error("Connection failed:", error.message);
    process.exitCode = 1;
  }
}

testSupabase();