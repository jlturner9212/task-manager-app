class Task < ApplicationRecord
  belongs_to :project
  belongs_to :parent_task, class_name: "Task", optional: true
  has_many :subtasks, class_name: "Task", foreign_key: :parent_task_id, dependent: :destroy

  # Keep existing numeric values stable; changing them would reinterpret saved tasks.
  enum :status, { pending: 0, in_progress: 1, completed: 2, not_started: 3 }
  enum :priority, { low: 0, medium: 1, high: 2 }

  validates :title, presence: true
  validate :parent_task_is_valid

  before_validation :assign_position, on: :create
  after_update :move_subtasks_to_same_project, if: :saved_change_to_project_id?

  private

  def move_subtasks_to_same_project
    subtasks.where.not(project_id: project_id).update_all(project_id: project_id)
  end

  def assign_position
    return if position.present?

    self.position = (project ? Task.where(project_id: project_id).maximum(:position) : nil).to_i + 1
  end

  def parent_task_is_valid
    return if parent_task_id.blank?

    if parent_task_id == id
      errors.add(:parent_task, "can't be the task itself")
    elsif parent_task.nil?
      errors.add(:parent_task, "must exist")
    elsif parent_task.project_id != project_id
      errors.add(:parent_task, "must be in the same project")
    elsif parent_task.parent_task_id.present?
      errors.add(:parent_task, "can't be a subtask itself")
    elsif subtasks.exists?
      errors.add(:parent_task, "can't be set on a task that already has subtasks")
    end
  end
end
