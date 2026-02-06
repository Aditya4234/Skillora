import CourseCard from '../../components/course/CourseCard';

export default function CoursesPage() {
    const dummyCourses = [
        { id: 1, title: "Modern Web Development", instructor: "Sarah Johnson", price: 49.99 },
        { id: 2, title: "Advanced Data Science", instructor: "Michael Chen", price: 79.99 },
        { id: 3, title: "UI/UX Design Masterclass", instructor: "Emma Davis", price: 59.99 },
        { id: 4, title: "Blockchain Fundamentals", instructor: "Alex Rivera", price: 69.99 },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold mb-4">Explore Our Courses</h1>
                <p className="text-gray-500">Pick the perfect course for your career growth.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {dummyCourses.map(course => (
                    <CourseCard key={course.id} {...course} />
                ))}
            </div>
        </div>
    );
}
