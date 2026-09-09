class AddProjectToTasks < ActiveRecord::Migration[7.2]
  class Project < ActiveRecord::Base; end
  class Task < ActiveRecord::Base; end

  def up
    add_reference :tasks, :project, foreign_key: true

    if Task.exists?(project_id: nil)
      default_project = Project.find_or_create_by!(name: "General")
      Task.where(project_id: nil).update_all(project_id: default_project.id)
    end

    change_column_null :tasks, :project_id, false
  end

  def down
    remove_reference :tasks, :project, foreign_key: true
  end
end
