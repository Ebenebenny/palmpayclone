let currentUser;
// let spinner = document.getElementById("loginSpinner");
// UserUi(currentUser);
const container = document.querySelector(".container-fluid");
const loginPageContainer = document.querySelector(".entertance");
const phoneNumber = document.querySelector(".phoneNumber");
const password = document.querySelector(".password");
const login = document.querySelector("#loginBut");
const logout = document.querySelector(".logout");

// login details
const login_container = document.querySelector("#login_container");
const loginPassword = document.querySelector(".login_password");
const loginNumber = document.querySelector(".login_number");

// register details
const register_container = document.querySelector("#register_container");
const registerPassword = document.querySelector(".register_password");
const register = document.querySelector("#registerBut");
const registerNumber = document.querySelector(".register_number");
// withdrawMode
const withdrawContainer = document.querySelector(".withdrawMode");
const withdrawButton = document.querySelector(".withdraw");
const continueButton = document.querySelector(".continue");
const withdrawInput = document.querySelector("#withdraw-input");
// transfer Mode
const depositContainer = document.querySelector(".depositContainer");
const transferContainer = document.querySelector(".tranferContainer");
const transferButton = document.querySelector("#transferButton");
const depositButton = document.querySelector("#depositButton");
const depositAmount = document.querySelector(".depositAmount");

console.log("i am a boy");
//Account balance Infomatin
const balance_label = document.querySelector(".balance");
console.log("my name");
const userDataContainer = document.querySelector(".user_detail_data");
// const allTable = document.querySelector(".allTable");

let user = JSON.parse(localStorage.getItem("user")) || [];
// localStorage.removeItem("user");
console.log(user);
login.addEventListener("click", loginUser);
register.addEventListener("click", registerUser);
depositButton.addEventListener("click", () => {
  depositMoney(currentUser);
});
transferButton.addEventListener("click", () => {
  transferMoney(currentUser);
});
//getting user from local storage
// const localStorageDetails = JSON.parse(localStorage.getItem("user"));
// console.log(user);
function hideContainer(containerName) {
  containerName.classList.add("hidden");
}
function showContainer(containerName) {
  containerName.classList.remove("hidden");
}

function toggleAccount() {
  document.querySelector("#login_container").classList.toggle("hidden");
  document.querySelector("#register_container").classList.toggle("hidden");
}
// hideContainer(container);
// hideContainer(withdrawContainer);

function logoutUser() {
  const remove = user.forEach((acc, id) => {
    user.splice(currentUser[id], 1);
    console.log(user);
  });

  // hideContainer(withdrawContainer);
  hideContainer(container);
  // hideContainer(depositContainer);
  // hideContainer(transferContainer);
  showContainer(login_container);
}

let spinner = document.getElementById("loginSpinner");

const UserUi = (userAcount) => {
  displayAccountBalance(userAcount);
  displayAccountHistory(userAcount);
  // depositMoney(userAcount);
};
function registerUser() {
  //form variables
  const registerPassword = document
    .querySelector("#register_password")
    .value.trim();
  const phoneNumber = document.querySelector("#phone_number").value.trim();
  const confirmPasword = document
    .querySelector("#confirm_password")
    .value.trim();
  const username = document.querySelector("#username").value.trim();
  //Check if user didnt input anything into the array
  if (!phoneNumber || !registerPassword || !username)
    return alert("All fields are required");
  //Check if password and confirm password match
  if (registerPassword != confirmPasword)
    return alert("password does not match");
  if (phoneNumber.length <= 6)
    return alert("Phone number length must be greater than 6 character");
  //check if user have already registered with phone number
  const userCheck = user.some(
    (userFound) => userFound.phoneNumber === phoneNumber
  );
  if (userCheck) return alert("user already Registered"); //alert error is number found
  //Adding user to the array User
  user.push({
    username,
    phoneNumber,
    registerPassword,
    accountBalance: 0,
    accountHistory: [],
    // transactionDate: [],
  });
  alert("Register Successfully, Kindly Login");
  // hideContainer(register_container);
  showContainer(login_container);
  //Settting the user into our local storage
  localStorage.setItem("user", JSON.stringify(user));
  console.log(user);
  // alert("registred Successfull");
}

function loginUser() {
  let loginPassword = document.querySelector("#login_password").value.trim();
  let loginNumber = document.querySelector("#account_number").value.trim();
  if (!loginNumber || !loginPassword) return alert("fill all details");
  currentUser = user.find((aUser) => aUser.phoneNumber === loginNumber);
  if (currentUser?.registerPassword === loginPassword) {
    spinner.style.display = "block";
    setTimeout(() => {
      spinner.style.display = "none";

      // hideContainer(login_container);
      // hideContainer(register_container);
      // showContainer(container);
      login_container.classList.add("hidden");
      register_container.classList.add("hidden");
      container.classList.remove("hidden");

      UserUi(currentUser);
    }, 2000);
  } else {
    alert("invalid details, Try Again");
  }
}

function depositMoney(account) {
  const depositAmounts = document.querySelector("#depositAmount").value.trim();
  const depositAmount = Number(depositAmounts);
  if (depositAmount < 100) return alert("cannot transfer less than 100");

  spinner.style.display = "block";
  setTimeout(() => {
    spinner.style.display = "none";
    account.accountHistory.push({
      type: "Deposit",
      amount: depositAmount,
      receiver: account.username,
      date: new Date().toLocaleString(),
    });
    account.transactionDate.push(new Date().toLocaleString());
    // account.accountBalance += Number(depositAmount);

    UserUi(currentUser);
    localStorage.setItem("user", JSON.stringify(user));
  }, 1500);
  transactionFilter("Deposit");
}

function displayAccountBalance(account) {
  const accBal = account.accountHistory.reduce(
    (balance, sum) => balance + sum.amount,
    0
  );

  account.accountBalance += accBal;
  document.querySelector(".balance").innerHTML = accBal;
  localStorage.setItem("user", JSON.stringify(user));
}

//Formatted Date
const formatMovementDate = function (date, locale) {
  const now = new Date();
  const diffMs = now - date; // difference in milliseconds
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 5) return "just now";
  if (diffSec < 60) return `${diffSec} seconds ago`;
  if (diffMin < 60) return `${diffMin} minutes ago`;
  if (diffHour < 24) return `${diffHour} hours ago`;
  if (diffDay === 1) return "yesterday";
  if (diffDay < 7) return `${diffDay} days ago`;
  if (diffDay < 30) return `${Math.floor(diffDay / 7)} weeks ago`;
  if (diffDay < 365) return `${Math.floor(diffDay / 30)} months ago`;
  if (diffYear === 1) return "a year ago";
  return `${diffYear} years ago`;
};

// ========Display Account History==============
function displayAccountHistory(account) {
  const transactionsBody = document.querySelector(".transactions-body");
  transactionsBody.innerHTML = "";
  account.accountHistory.forEach((userAcc, id) => {
    const type = userAcc.type;
    let date = userAcc.date;
    date = new Date(date);
    const displayDate = formatMovementDate(date, "en-NG");
    // let year = `${date.getFullYear()}`.padStart(2, "0");
    // let month = `${date.getMonth()}`.padStart(2, "0");
    // let day = `${date.getDay()}`.padStart(2, "0");
    // let hour = `${date.getHours()}`.padStart(2, "0");
    // let minute = `${date.getMinutes()}`.padStart(2, "0");
    // let second = `${date.getSeconds()}`.padStart(2, "0");
    let html = `
      <tr>
        <td>${userAcc.receiver}</td>
        <td>${type}</td>
        <td class="${
          userAcc.type === "Deposit" ? "text-primary" : "text-danger"
        }">${userAcc.amount}</td>
        <td>⏰${displayDate}</td>
      </tr>


     
    `;
    transactionsBody.insertAdjacentHTML("beforeend", html);
  });
}

function transferMoney(account) {
  const receiverAccountNumber = document
    .querySelector("#reciverAccountNumber")
    .value.trim();
  const transferAmounts = document.querySelector("#transferAmount").value;
  const transferAmount = Number(transferAmounts);
  if (!receiverAccountNumber || !transferAmount)
    return alert("All fields are required");
  if (transferAmount < 100) return alert("100 is the minimum transfer amount");
  let receiverAccount = user.find(
    (userAcc) => userAcc.phoneNumber === receiverAccountNumber
  );
  if (!receiverAccount) return alert("User doesn't exist");
  if (account.accountBalance < transferAmount)
    return alert("insuffiecient funds");
  spinner.style.display = "block";
  setTimeout(() => {
    spinner.style.display = "none";
    //Update user Account
    account.accountBalance -= transferAmount;
    account.accountHistory.push({
      type: "Transfer",
      amount: -Number(transferAmount),
      sender: account.username,
      receiver: receiverAccount.username,
      date: new Date().toLocaleString(),
    });
    receiverAccount.accountHistory.push({
      type: "Deposit",
      amount: Number(transferAmount),
      sender: account.username,
      receiver: receiverAccount.username,
      date: new Date().toLocaleString(),
    });
    account.transactionDate.push(new Date().toISOString());
    displayAccountBalance(account);
    displayAccountHistory(account);
    //Update reciever Account
    // receiverAccount.accountBalance += Number(transferAmount);
    // receiverAccount.accountHistory.push(Number(transferAmount));
    receiverAccount.transactionDate.push(new Date().toISOString());

    localStorage.setItem("user", JSON.stringify(user));
    console.log(user);
  }, 1500);
}

function transactionFilter(type) {
  const transactionsBody = document.querySelector(".transactions-body");

  transactionsBody.innerHTML = "";
  const transactionType = currentUser.accountHistory.filter(
    (transaction) => transaction.type === type
  );

  transactionType.forEach((transaction) => {
    let date = transaction.date;
    date = new Date(date);
    const displayDate = formatMovementDate(date, "en-NG");
    let html = `
      <tr>
        <td>${transaction.receiver}</td>
        <td>${transaction.type}</td>
        <td class="${
          transaction.type === "Deposit" ? "text-primary" : "text-danger"
        }">${transaction.amount}</td>
        <td>${displayDate}</td>
      </tr>


     
    `;
    transactionsBody.insertAdjacentHTML("beforeend", html);
  });
}
document.getElementById("getDeposit").addEventListener("click", () => {
  transactionFilter("Deposit");
});

document.getElementById("getWithdrawal").addEventListener("click", () => {
  transactionFilter("transfer");
});
// function filterTransaction(type) {
//   const transactionsBody = document.querySelector(".transactions-body");
//   transactionsBody.innerHTML = "";
//   const filteredTransactions = currentUser.accountHistory.filter(
//     (transaction) => transaction.type === type
//   );
//   filteredTransactions.forEach((transaction) => {
//     const html = `
//       <tr>
//         <td>${transaction.receiver}</td>
//         <td>${transaction.type}</td>
//         <td class="text-danger">${transaction.amount}</td>
//         <td>${new Date(transaction.date).toLocaleString()}</td>
//       </tr>
//     `;
//     transactionsBody.insertAdjacentHTML("beforeend", html);
//   });
// }

// document.getElementById("getDeposit").addEventListener("click", () => {
//   filterTransaction("Deposit");
// });

// document.getElementById("getWithdrawal").addEventListener("click", () => {
//   filterTransaction("Transfer");
// });

//   day: "numeric",
//   month: "numeric",
//   year: "numeric",
//   weekday: 'long',
// };
// const locale = navigator.languages;
// console.log(locale);

// depositMoney(currentUser)
// const allCostormers = [costormer1, costormer2, costormer3];
// transferContainer.classList.add("hidden");
// const user = allCostormers.find((customer) => customer.name === "ayomide");
// if (user) {
//   loginPageContainer.classList.add("hidden");
//   transferContainer.classList.remove("hidden");
//   // withdrawContainer.classList.add("hidden");
//   const accountHistory = user.fundInfo.reduce((acc, sum) => acc + sum, 0);
//   user.accountBalance = user.accountBalance + accountHistory;
//   //   user.accountBalance += accountHistory;
//   balance_label.textContent = Number(user.accountBalance);
//   console.log(user.fundInfo);

//   const transactionsBody = document.querySelector(".transactions-body");

//   //  const renderHistory = () =>
//   function renderHistory() {
//     transactionsBody.innerHTML = ""; // clear old rows

//     user.fundInfo.forEach((info) => {
//       const payment_type = info > 0 ? "Deposit" : "Withdraw";
//       const amount = Math.abs(info); // show positive number
//       const color = info > 0 ? "green" : "red";

//       const html = `
//       <tr>
//         <td>
//           <div class="david">
//             <div class="image2">
//               <img src="boy.jpeg" class="image2">
//             </div>
//             <div class="name">
//               <span class="name">${user.name}</span>
//             </div>
//           </div>
//         </td>
//         <td>${payment_type}</td>
//         <td style="font-size: 18px; text-align: center; color:${color};">
//           #${amount}
//         </td>
//         <td>${new Date().toLocaleString()}</td>
//       </tr>
//     `;
//       transactionsBody.insertAdjacentHTML("beforeend", html);
//     });
//   }

//   renderHistory();
//   console.log(user.fundInfo);
//   continueButton.addEventListener("click", () => {
//     // console.log(user.accountBalance);
//     if (Number(withdrawInput.value) < 100) {
//       alert("cannot withdraw less than 100 Naira");
//     } else if (Number(withdrawInput.value) > user.accountBalance) {
//       alert("Insufficent Fund");
//       console.log("Error");
//     } else {
//       const accountHistory = user.fundInfo.push(withdrawInput.value);
//       user.accountBalance = user.accountBalance - accountHistory;
//       // console.log(accountHistory);
//       balance_label.textContent = user.accountBalance;
//       renderHistory();
//     }
//   });

//   // depositButton.addEventListener("click", function () {
//   //   const amount = Number(depositAmount.value);
//   //   if (amount <= 50) {
//   //     console.log("can not deposit less than 50 Naira");
//   //   } else {
//   //     user.fundInfo.unshift(amount);
//   //     user.accountBalance += amount;

//   //     balance_label.textContent = user.accountBalance;

//   //     renderHistory();
//   //   }
//   // });
//   const reciverAccountNumber = document.querySelector(".reciverAccountNumber");
//   depositButton.addEventListener("click", function () {
//     const amount = Number(depositAmount.value);
//     const userAccNo = reciverAccountNumber.value;
//     const receiverAccount = allCostormers.find(
//       (customer) => customer.accountNumber === userAccNo
//     );
//     if (userAccNo < 100) {
//       alert("cannot transfer less than 100");
//     } else if (!receiverAccount) {
//       alert("Invalid Account Number");
//     } else if (receiverAccount.accountNumber === userAccNo) {
//       alert("You cant send money to yourself");
//     } else if (user.accountBalance < amount) {
//       alert("Insufficient fund");
//     } else {
//       user.fundInfo.unshift(-amount);
//       receiverAccount.fundInfo.push(amount);
//       user.accountBalance -= amount;
//       console.log(receiverAccount.fundInfo, receiverAccount.accountBalance);
//       balance_label.textContent = user.accountBalance;
//       renderHistory();
//     }
//   });
// } else {
//   container.classList.add("hidden");
//   loginPageContainer.classList.remove("hidden");
// }
// console.log(user.accountBalance);

// login.addEventListener("click", () => {});

// // console.log(allCostormer.costormer3)

// // function showLogin(loginpage) {
// //   loginpage.classList.remove("hidden");
// // }

// // function hidden() {
// //   container.classList.add("hidden");
// //   entertance.classList.add("hidden");
// //   transferMode.classList.add("hidden");
// //   withdrawMode.classList.add("hidden");
// // }

// // hidden();
// // showLogin(entertance);

// // transferButton.addEventListener("click", () => {
// //   setTimeout(() => {
// //     hidden();
// //     showLogin(transferMode);
// //   }, 1500);
// //   continues.addEventListener("click", () => {
// //     hidden();
// //     showLogin(container);
// //   });
// // });

// // withdrawButton.addEventListener("click", function () {
// //   setTimeout(() => {
// //     hidden();
// //     showLogin(withdrawMode);
// //   }, 1500);
// //   continueButton.addEventListener("click", () => {
//     hidden();
//     showLogin(container);
//   });
// });

// login.addEventListener("click", function () {
//   const phone = Number(phoneNumber.value);
//   const pin = password.value;
//   const foundCustomer = allCostormer.find(
//     (customer) => customer.Number === phone && customer.pin == pin
//   );
//   if (foundCustomer) {
//     alert(`Welcome ${foundCustomer.name}`);
//     setTimeout(() => {
//       hidden();
//       showLogin(container);
//     }, 2000);
//   } else if (!phone || !pin) {
//     alert("Field Can not be Empty");
//   } else {
//     alert("Phone number Does not Exit");
//   }
// });
