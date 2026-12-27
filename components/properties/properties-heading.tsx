type PropertiesHeadingProps = {
  title: string;
  className?: string;
};

export default function PropertiesHeading({
  title,
  className = 'text-[24px] sm:text-[26px] md:text-[28px] lg:text-[30px] xl:text-[32px] 2xl:text-[34px] font-extrabold text-navy',
}: PropertiesHeadingProps) {
  return <h1 className={className}>{title}</h1>;
}
