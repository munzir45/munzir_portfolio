import React from "react";
import NavLink from "./NavLink";

const MenuOverlay = ({ links }) => {
  return (
    <ul className="flex flex-col py-4 items-center">
      {links.map((link, index) => (
        <li key={index}>
          <NavLink href={link.href} title={link.title} target={link.target} />
        </li>
      ))}
    </ul>
  );
};

export default MenuOverlay;


// import React from "react";
// import NavLink from "./NavLink";

// const MenuOverlay = ({ links }) => {
//   return (
//     <div className="md:hidden fixed top-16 left-0 w-full bg-white shadow-lg z-50">
//       <ul className="flex flex-col items-center py-4 space-y-4">
//         {links.map((link, index) => (
//           <li key={index}>
//             <NavLink
//               href={link.href}
//               title={link.title}
//               target={link.target}
//             />
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default MenuOverlay;
