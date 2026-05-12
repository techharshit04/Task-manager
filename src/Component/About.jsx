function About() {
    return (
        <div className="w-full flex items-center justify-center">
            <div className="text-white w-[85%] flex flex-col items-center justify-center">
                <h5 className="text-blue-600 text-4xl font-bold mt-[10%] max-[1000px]:mt-[13%] max-[800px]:mt-[16%] max-[600px]:mt-[19%] max-[400px]:mt-[25%] max-[310px]:mt-[28%]">About US</h5>
                <div className="mt-[3%] p-[5%] bg-sky-800 ">
                    <h5 className="max-[600px]:text-sm">Welcome to TaskWhiz, your ultimate companion for mastering productivity and organization. In today’s fast-paced world, juggling tasks, deadlines, and priorities can feel overwhelming. That’s why we created a task management solution that doesn’t just organize your to-do list but transforms the way you work and live. At TaskWhiz, our mission is simple: to empower individuals and teams to achieve more, stress less, and stay focused on what truly matters. Whether it’s personal goals, professional projects, or everyday tasks, our app is designed to provide a seamless, intuitive experience that fits effortlessly into your lifestyle.</h5>
                    <h2 className="mt-7 text-4xl font-semibold">What We Offer</h2>
                    <div className="mt-7 max-[600px]:text-sm">
                        <h5>1.Plan and Organize with Ease: Create tasks, set deadlines, and break down big projects into manageable steps.</h5>
                        <h5>2.Track Progress Effortlessly: Stay updated on what’s done and what needs attention with clear visual progress indicators.</h5>
                        <h5>3.Collaborate Seamlessly: Work together with your team by assigning tasks, sharing updates, and keeping everyone on the same page.</h5>
                        <h5>4.Stay Focused: With features like reminders, notifications, and priority settings, you’ll never lose track of your important tasks.</h5>
                        <h5>5.Declutter Your Workspace: Edit, archive, or delete tasks easily to keep your workflow clean and efficient.</h5>
                        <h5>We believe productivity shouldn’t be complicated. Our app simplifies the way you manage tasks, helping you reclaim your time and energy for the things that matter most. With a clean interface, customizable options, and tools built for both individuals and teams, TaskWhiz is here to support your journey toward success—one task at a time.</h5>
                        <h5>Join the thousands of users who trust TaskWhiz to organize their day, achieve their goals, and stay ahead. Let’s simplify your life and transform the way you manage tasks!</h5>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About;