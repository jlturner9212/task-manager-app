class AddParentTaskToTasks < ActiveRecord::Migration[7.2]
  def change
    add_reference :tasks, :parent_task, foreign_key: { to_table: :tasks }, index: true
  end
end
