require 'rails_helper'

RSpec.describe Task, type: :model do
  let(:project) { Project.create!(name: "Test Project") }

  it "assigns the next position within its project" do
    first = Task.create!(title: "First", project: project)
    second = Task.create!(title: "Second", project: project)

    expect(first.position).to eq(1)
    expect(second.position).to eq(2)
  end

  it "tracks position independently per project" do
    other_project = Project.create!(name: "Other Project")
    Task.create!(title: "A", project: project)
    Task.create!(title: "B", project: project)
    first_in_other = Task.create!(title: "C", project: other_project)

    expect(first_in_other.position).to eq(1)
  end

  describe "parent/subtask relationships" do
    let(:parent) { Task.create!(title: "Parent", project: project) }

    it "allows a subtask to reference a parent task in the same project" do
      subtask = Task.create!(title: "Subtask", project: project, parent_task: parent)
      expect(subtask).to be_valid
      expect(parent.subtasks).to include(subtask)
    end

    it "rejects a parent task from a different project" do
      other_project = Project.create!(name: "Other Project")
      other_parent = Task.create!(title: "Other Parent", project: other_project)

      subtask = Task.new(title: "Subtask", project: project, parent_task: other_parent)
      expect(subtask).not_to be_valid
    end

    it "rejects nesting a subtask under another subtask" do
      subtask = Task.create!(title: "Subtask", project: project, parent_task: parent)
      grandchild = Task.new(title: "Grandchild", project: project, parent_task: subtask)

      expect(grandchild).not_to be_valid
    end

    it "rejects assigning a parent to a task that already has subtasks" do
      Task.create!(title: "Subtask", project: project, parent_task: parent)
      other_parent = Task.create!(title: "Other Parent", project: project)

      parent.parent_task = other_parent
      expect(parent).not_to be_valid
    end

    it "destroys subtasks when the parent is destroyed" do
      Task.create!(title: "Subtask", project: project, parent_task: parent)
      expect { parent.destroy! }.to change(Task, :count).by(-2)
    end

    it "moves subtasks along with the parent when its project changes" do
      subtask = Task.create!(title: "Subtask", project: project, parent_task: parent)
      other_project = Project.create!(name: "Other Project")

      parent.update!(project: other_project)

      expect(subtask.reload.project_id).to eq(other_project.id)
    end
  end
end
