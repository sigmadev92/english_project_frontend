const Footer = () => {
  return (
    <footer className="bg-[#0000009a] text-white center h-[100px]">
      <p>
        Vocab Tracker | Developed by{" "}
        <strong>
          Devansh and Alpha Systems & Software Solutions Pvt Ltd (DASSSL)
        </strong>
      </p>
      <p>{new Date().getFullYear()} All Rights Reserved</p>
    </footer>
  );
};

export default Footer;
