

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-md shadow p-3 hover:shadow-lg transition max-w-xs mx-auto">
  
  <img
  src={course.thumbnail}
  alt={course.title}
  style={{ width: '100%', height: '500px', objectFit: 'cover'}}
  className="rounded"
/>
      <h3 className="text-lg font-semibold mt-3">{course.title}</h3>
      <p className="text-sm text-gray-600 mt-1">
        {course.short_description.replace(/<[^>]+>/g, "")}
      </p>
      <a
        href={course.detail_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
      >
        Voir
      </a>
    </div>
  );
};

export default CourseCard;
