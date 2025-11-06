// Create a Map to store contact information
let contacts = new Map();

// Add contact details (name as key, details as value object)
contacts.set("Sachin", { age: 22, email: "sachin@example.com", location: "India" });
contacts.set("Rahul", { age: 25, email: "rahul@example.com", location: "Mumbai" });
contacts.set("Priya", { age: 21, email: "priya@example.com", location: "Delhi" });

// Function to retrieve contact details by name
function getContactDetails(name) {
  if (contacts.has(name)) {
    let details = contacts.get(name);
    console.log(`Contact Details of ${name}:`);
    console.log(`Age: ${details.age}`);
    console.log(`Email: ${details.email}`);
    console.log(`Location: ${details.location}`);
  } else {
    console.log(`No contact found with the name "${name}".`);
  }
}

// Test the function
getContactDetails("Sachin");
getContactDetails("Priya");
getContactDetails("Amit"); // name not in Map
