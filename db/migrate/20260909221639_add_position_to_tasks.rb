class AddPositionToTasks < ActiveRecord::Migration[7.2]
  def up
    add_column :tasks, :position, :integer

    execute <<~SQL
      UPDATE tasks
      SET position = ranked.rank
      FROM (
        SELECT id, ROW_NUMBER() OVER (PARTITION BY project_id ORDER BY id) AS rank
        FROM tasks
      ) AS ranked
      WHERE tasks.id = ranked.id
    SQL

    change_column_null :tasks, :position, false
  end

  def down
    remove_column :tasks, :position
  end
end
