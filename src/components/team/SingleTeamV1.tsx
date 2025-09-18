// import { Link } from "react-router-dom";

// interface DataType {
//     id?: number;
//     thumb?: string;
//     name?: string;
//     designation?: string;
//     text?: string;
//     delay?: number;
// }

// const SingleTeamV1 = ({ member }: { member: DataType }) => {
//     const { id, thumb, name, designation, text, delay } = member;

//     return (
//         <>
//             <div className="team-member-box" data-aos="fade-up" data-aos-delay={delay}>
//                 <div className="img-box">
//                     <Link to={`/team-details/${id}`}>
//                         <img src={`/assets/images/${thumb}`} alt="team-img" />
//                     </Link>
//                 </div>
//                 <div className="content">
//                     <Link to={`/team-details/${id}`}>
//                         <span className="name">{name}</span>
//                     </Link>
//                     <span className="designation">{designation}</span>
//                     <div className="shape"><span /></div>
//                     <p>{text}</p>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default SingleTeamV1;

import { Link } from "react-router-dom";
// ⬇️ Use fa6 in react-icons v5
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa6";


interface DataType {
  id?: number;
  thumb?: string;
  name?: string;
  designation?: string;
  text?: string;
  delay?: number;
  fb?: string;
  linkedin?: string;
  insta?: string;
}

const SingleTeamV1 = ({ member }: { member: DataType }) => {
  const { id, thumb, name, designation, text, delay, fb, linkedin, insta } = member;

  return (
    <div className="team-member-box" data-aos="fade-up" data-aos-delay={delay}>
      <div className="img-box">
        <Link to={`/team-details/${id}`}>
          <img src={`/assets/images/${thumb}`} alt="team-img" />
        </Link>
      </div>

      <div className="content">
        <Link to={`/team-details/${id}`}>
          <span className="name">{name}</span>
        </Link>
        <span className="designation">{designation}</span>
        <div className="shape"><span /></div>
        <p>{text}</p>

        {/* Social Icons Row */}
        <div className="social-icons mt-3 flex items-center gap-3 text-base">
  <a href={fb || '#'} target="_blank" rel="noopener noreferrer"
     className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white text-neutral-900"
     aria-label="Facebook" title="Facebook">
    <FaFacebookF size={18} />
  </a>
  <a href={linkedin || '#'} target="_blank" rel="noopener noreferrer"
     className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white text-neutral-900"
     aria-label="LinkedIn" title="LinkedIn">
    <FaLinkedinIn size={18} />
  </a>
  <a href={insta || '#'} target="_blank" rel="noopener noreferrer"
     className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white text-neutral-900"
     aria-label="Instagram" title="Instagram">
    <FaInstagram size={18} />
  </a>
</div>

      </div>
    </div>
  );
};

export default SingleTeamV1;

