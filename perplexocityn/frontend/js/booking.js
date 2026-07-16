const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = bookingForm.querySelector('input[placeholder="Full Name"]');
    const address = bookingForm.querySelector('input[placeholder="Address"]');
    const profession = bookingForm.querySelector("select");
    const date = bookingForm.querySelector('input[type="date"]');
    const time = bookingForm.querySelector('input[type="time"]');
    const notes = bookingForm.querySelector("textarea");

    const fields = [fullName, address, profession, date, time];
    let valid = true;

    fields.forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = "red";
        valid = false;
      } else {
        field.style.borderColor = "#d1d5db";
      }
    });

    if (!valid) {
      alert("Please fill all required fields.");
      return;
    }

    const bookingData = {
      customerName: fullName.value,
      customerEmail: "customer@example.com",
      customerPhone: "",
      providerId: "66c000000000000000000001",
      profession: profession.value,
      address: address.value,
      date: date.value,
      time: time.value,
      notes: notes.value
    };

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Booking submitted successfully!");
        bookingForm.reset();
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Something went wrong while submitting booking.");
    }
  });
}
/*const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = bookingForm.querySelectorAll("input, select, textarea");
    let isValid = true;

    inputs.forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = "red";
        isValid = false;
      } else {
        field.style.borderColor = "#d1d5db";
      }
    });

    if (!isValid) {
      alert("Please fill all fields before submitting.");
      return;
    }

    alert("Booking submitted successfully!");
    bookingForm.reset();
  });
}*/