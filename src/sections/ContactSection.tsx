import BaseCard from "../components/shared/BaseCard";
import { type ContactType, contacts } from "../data/contacts";

interface IContactIcon {
	contact: ContactType;
}

const ContactIcon: React.FC<IContactIcon> = ({ contact }) => {
	return (
		<li>
			<a
				href={contact.url}
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex"
			>
				<img
					className="h-[85px] w-[85px]"
					src={contact.icon}
					alt={contact.name}
				/>
			</a>
		</li>
	);
};

export default function ContactSection() {
	return (
		<section
			id="contact"
			className="mx-auto flex w-full max-w-[var(--container-content)] justify-center px-6 pb-12 md:pb-20"
		>
			<BaseCard className="w-fit!" title="Contact" mainCard headingLevel={2}>
				<ul className="mt-12 flex list-none flex-col gap-12 self-center pl-0 md:flex-row">
					{contacts.map((contact) => (
						<ContactIcon key={contact.name} contact={contact} />
					))}
				</ul>
			</BaseCard>
		</section>
	);
}
