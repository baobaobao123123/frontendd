const courseList = document.getElementById('course-list');
const openAddCourseModal = document.getElementById('open-add-course-modal');
const courseModal = document.getElementById('course-modal');
const courseForm = document.getElementById('course-form');
const courseNameInput = document.getElementById('course-name');
const courseDescriptionInput = document.getElementById('course-description');

class Course {
  // Khởi tạo
  constructor(id, name, description) {
    this.id = id;
    this.name = name;
    this.description = description;
  }

  // Render giao diện
  render() {
    return `
      <tr>
        <td>${this.id}</td>
        <td>${this.name}</td>
        <td>${this.description}</td>
        <td>
          <button class="action-button edit-button" data-id="${this.id}">
            <i class="fas fa-edit"></i>
          </button>
          <button class="action-button delete-button" data-id="${this.id}">
            <i class="fas fa-trash-alt"></i>
          </button>
        </td>
      </tr>
    `;
  }
}

// Show dữ liệu khóa học
function courseList() {
  fetch('https://my-json-server.typicode.com/baobaobao123123/backenddbJson/products')
    .then(response => response.json())
    .then(courses => {
      let html = '';
      courses.forEach(item => {
        const course = new Course(item.id, item.name, item.description);
        html += course.render();
      });
      courseList.innerHTML = html;
    })
    .catch(err => console.error("Lỗi:", err));
}

// Hiện modal thêm khóa học
openAddCourseModal.addEventListener('click', () => {
  courseModal.style.display = 'block';
});

// Khi post dữ liệu mới lên server
courseForm.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const newCourse = {
    id: Date.now().toString(),
    name: courseNameInput.value,
    description: courseDescriptionInput.value,
  };

  fetch('https://my-json-server.typicode.com/baobaobao123123/backenddbJson/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newCourse),
  })
    .then(() => {
      courseModal.style.display = 'none';
      courseList(); // Cập nhật lại danh sách
    })
    .catch(error => console.error("Lỗi:", error));
});
