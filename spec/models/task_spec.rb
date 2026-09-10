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
end
