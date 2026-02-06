import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const CustomerDetails = () => {
  const { customerId } = useParams();

  const fetchCustomerDetails = async () => {
    const response = await fetch(
      `http://localhost:3000/customers/${customerId}`,
    );
    const data = await response.json();
    return data;
  };

  const {
    data: customerData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["customerDetails", customerId],
    queryFn: fetchCustomerDetails,
  });

  if (isLoading) {
    return <div>Loading customer details...</div>;
  }

  if (error) {
    return <div>Error loading customer details: {error.message}</div>;
  }

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        padding: "2rem",
        margin: "2rem auto",
        maxWidth: 600,
      }}
    >
      <h2
        style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}
      >
        Customer Details
      </h2>
      <div style={{ lineHeight: 1.8 }}>
        <div>
          <strong>ID: {customerData.id}</strong>
        </div>
        <div>
          <strong>Name: </strong>
          {customerData.firstName && customerData.firstName}{" "}
          {customerData.lastName && customerData.lastName}
        </div>
        <div>
          <strong>Email:</strong> {customerData.email && customerData.email}
        </div>
        <div>
          <strong>Phone:</strong> {customerData.phone && customerData.phone}
        </div>
        <div>
          <strong>Member Since:</strong>{" "}
          {customerData.memberSince &&
            new Date(customerData.memberSince).toLocaleDateString()}
        </div>
        <div>
          <strong>Status:</strong> {customerData.status && customerData.status}
        </div>
        <div style={{ marginTop: "1rem" }}>
          <strong>Address:</strong>
          {customerData.address ? (
            <div style={{ marginLeft: "1rem" }}>
              <div>
                <strong>Street: </strong>
                {customerData.address.street && customerData.address.street}
              </div>
              <div>
                <strong>City:</strong>{" "}
                {customerData.address.city && customerData.address.city}
              </div>
              <div>
                <strong>Province:</strong>{" "}
                {customerData.address.province && customerData.address.province}
              </div>
              <div>
                <strong>Postal Code:</strong>{" "}
                {customerData.address.postalCode &&
                  customerData.address.postalCode}
              </div>
            </div>
          ) : (
            <div style={{ marginLeft: "1rem" }}>
              No address for this customer
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
