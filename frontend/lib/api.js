const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

export async function getProducts() {
  const response = await fetch(
    `${API_URL}/products`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch products"
    );
  }

  return response.json();
}

export async function getProduct(
  slug
) {
  const response = await fetch(
    `${API_URL}/products/slug/${slug}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch product"
    );
  }

  return response.json();
}

export async function createOrder(
  orderData
) {
  const response = await fetch(
    `${API_URL}/orders`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(
        orderData
      ),
    }
  );

  const data =
    await response.json();

  if (!response.ok) {
    throw new Error(
      data.message
    );
  }

  return data;
}

export async function getOrderByNumber(
  orderNumber
) {
  const response = await fetch(
    `${API_URL}/orders/track/${orderNumber}`
  );

  if (!response.ok) {
    throw new Error(
      "Order not found"
    );
  }

  return response.json();
}

/* ADMIN */

export async function getOrders() {
  const response = await fetch(
    `${API_URL}/orders`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch orders"
    );
  }

  return response.json();
}

export async function updateOrder(
  id,
  status
) {
  const response = await fetch(
    `${API_URL}/orders/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        status,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to update order"
    );
  }

  return response.json();
}

export async function deleteOrder(
  id
) {
  const response = await fetch(
    `${API_URL}/orders/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to delete order"
    );
  }

  return response.json();
}

export async function loginAdmin(
  username,
  email,
  password
) {
  const response = await fetch(
    `${API_URL}/admin/login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        username,
        email,
        password,
      }),
    }
  );

  const data =
    await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        "Login failed"
    );
  }

  return data;
}