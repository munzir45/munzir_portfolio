import Link from "next/link";

const NavLink = ({ href, title, target }) => {
  return (
   <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="block py-2 pl-3 pr-4 text-[#f3f5f5] sm:text-xl rounded md:p-0 hover:text-blue-500"
    >
      {title}
    </Link>
  );
};

export default NavLink;



