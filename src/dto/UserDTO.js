export const userDTO = (user) => {
  if (!user) return null;

  return {
    id: user._id,
    email: user.email,
    role: user.role,
    first_name: user.first_name,
    last_name: user.last_name,
    cart: user.cart
  };
};
