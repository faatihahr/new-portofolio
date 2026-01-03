import React from 'react'
import FloatingDecoration from './FloatingDecoration'
import SkillCard from './SkillCard'
import SkillBar from './SkillBar'
import { SkillCategory, SkillBarData } from '@/lib/types'
import { Code, Hammer, Wrench } from 'lucide-react'

const SkillsSection: React.FC = () => {
	const skillCategories: SkillCategory[] = [
		{
			icon: <Code size={40} />,
			title: 'Frontend',
			skills: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 & CSS3'],
			color: 'pink',
			delay: '200'
		},
		{
			icon: <Hammer size={40} />,
			title: 'Backend',
			skills: ['Node.js & Express', 'PostgreSQL & MySQL', 'MongoDB', 'RESTful APIs', 'Laravel'],
			color: 'yellow',
			delay: '300'
		},
		{
			icon: <Wrench size={40} />,
			title: 'Tools & Others',
			skills: ['Git & GitHub', 'Vercel'],
			color: 'green',
			delay: '400'
		}
	]

	const skillBars: SkillBarData[] = [
		{ name: 'Frontend Development', percentage: 90, gradient: 'from-pink-400 to-yellow-300', delay: '500' },
		{ name: 'Backend Development', percentage: 85, gradient: 'from-blue-400 to-green-300', delay: '100' },
		{ name: 'UI/UX Design', percentage: 75, gradient: 'from-purple-400 to-pink-300', delay: '200' }
	]

	return (
		<section id="skills" className="section-transparent min-h-screen text-white p-6 md:p-12 overflow-hidden relative">
			<FloatingDecoration className="absolute top-20 right-10 w-40 h-40 bg-white opacity-10 rounded-full" />
			<FloatingDecoration className="absolute bottom-40 left-20 w-32 h-32 bg-yellow-300 opacity-10 rounded-full" delay={1.5} />

			<div className="max-w-6xl mx-auto font-belgiano">
				<h2
					className="text-6xl md:text-[10rem] font-bold mb-16 text-white animate-scaleIn font-natural-charcoal"
					style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}
				>
					skills
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{skillCategories.map((category) => (
						<SkillCard key={category.title} {...category} />
					))}
				</div>

				<div className="mt-16 space-y-6">
					{skillBars.map((bar) => (
						<SkillBar key={bar.name} {...bar} />
					))}
				</div>
			</div>
		</section>
	)
}

export default SkillsSection
