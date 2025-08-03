document.addEventListener("DOMContentLoaded", () => {
  const uid = localStorage.getItem("userId");
  const tbody = document.getElementById('transactionBody');

  if (!uid) {
    Swal.fire("Unauthorized", "Please login first!", "warning").then(() => {
      window.location.href = "login.html";
    });
    return;
  }

  // Fetch all transactions for the logged-in user
  axios.get("https://codingshika.com/APP/EXP/transaction_list.php?uid=" + uid)
    .then(response => {
      const transactions = response.data.posts.post;

      // Check if transactions are empty
      if (!transactions || transactions.length === 0) {
        tbody.innerHTML = "<tr><td colspan='5' class='text-center'>No transactions found.</td></tr>";
        return;
      }

      // Clear existing rows
      //tbody.innerHTML = "";

      // Loop through all transactions and show each one
      transactions.forEach((tx, index) => {
        const type = tx.CREDIT !== "0" ? "Credit" : "Debit";
        const amount = tx.CREDIT !== "0" ? tx.CREDIT : tx.DEBIT;

        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${index + 1}</td>
          <td>${tx.DATE}</td>
          <td>${type}</td>
          <td>₹${amount}</td>
          <td>${tx.NOTE}</td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch(error => {
      console.error('Error fetching transactions:', error);
      tbody.innerHTML = "<tr><td colspan='5' class='text-center text-danger'>Error loading transactions.</td></tr>";
    });

  // Search Functionality
  document.getElementById("searchBox").addEventListener("keyup", function () {
    let filter = this.value.toUpperCase();
    let rows = document.querySelectorAll("#transactionBody tr");

    rows.forEach(row => {
      let date = row.cells[1].innerText.toUpperCase();
      let note = row.cells[4].innerText.toUpperCase();
      row.style.display = (date.includes(filter) || note.includes(filter)) ? "" : "none";
    });
  });
});
