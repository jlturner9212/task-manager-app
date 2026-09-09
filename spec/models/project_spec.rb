require 'rails_helper'

RSpec.describe Project, type: :model do
  it "is invalid without a name" do
    project = Project.new(name: nil)
    expect(project).not_to be_valid
  end

  it "destroys dependent tasks when destroyed" do
    project = Project.create!(name: "Test Project")
    project.tasks.create!(title: "Task")
    expect { project.destroy! }.to change(Task, :count).by(-1)
  end
end
