import toast from "react-hot-toast";

const Notify = (type, message) => {
  if (toast[type]) {
    toast[type](message, {
      position: "top-center",
      duration: 3000,
    });
  } else {
    toast(message, {
      position: "top-center",
      duration: 3000,
    });
  }
};

export default Notify;
