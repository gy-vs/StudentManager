const { Student } = require('../models');

const getStudents = async (req, res) => {
  try {
    const students = await Student.findAll({
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      code: 200,
      data: students
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({
      code: 500,
      message: '获取学生列表失败'
    });
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    
    if (!student) {
      return res.status(404).json({
        code: 404,
        message: '学生不存在'
      });
    }
    
    res.json({
      code: 200,
      data: student
    });
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({
      code: 500,
      message: '获取学生信息失败'
    });
  }
};

const createStudent = async (req, res) => {
  try {
    const { studentId, name, gender, age, className, phone } = req.body;
    
    if (!studentId || !name || !gender || !age || !className) {
      return res.status(400).json({
        code: 400,
        message: '缺少必填字段'
      });
    }
    
    const existing = await Student.findOne({ where: { studentId } });
    if (existing) {
      return res.status(400).json({
        code: 400,
        message: '学号已存在'
      });
    }
    
    const student = await Student.create({
      studentId,
      name,
      gender,
      age,
      className,
      phone
    });
    
    res.status(201).json({
      code: 200,
      message: '新增成功',
      data: student
    });
  } catch (error) {
    console.error('Create student error:', error);
    res.status(500).json({
      code: 500,
      message: '新增学生失败'
    });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentId, name, gender, age, className, phone } = req.body;
    
    const student = await Student.findByPk(id);
    
    if (!student) {
      return res.status(404).json({
        code: 404,
        message: '学生不存在'
      });
    }
    
    if (studentId && studentId !== student.studentId) {
      const existing = await Student.findOne({ where: { studentId } });
      if (existing) {
        return res.status(400).json({
          code: 400,
          message: '学号已存在'
        });
      }
    }
    
    await student.update({
      studentId: studentId || student.studentId,
      name: name || student.name,
      gender: gender || student.gender,
      age: age || student.age,
      className: className || student.className,
      phone: phone !== undefined ? phone : student.phone
    });
    
    res.json({
      code: 200,
      message: '更新成功',
      data: student
    });
  } catch (error) {
    console.error('Update student error:', error);
    res.status(500).json({
      code: 500,
      message: '更新学生失败'
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const student = await Student.findByPk(id);
    
    if (!student) {
      return res.status(404).json({
        code: 404,
        message: '学生不存在'
      });
    }
    
    await student.destroy();
    
    res.json({
      code: 200,
      message: '删除成功'
    });
  } catch (error) {
    console.error('Delete student error:', error);
    res.status(500).json({
      code: 500,
      message: '删除学生失败'
    });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
