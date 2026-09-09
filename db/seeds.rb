# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
task_manager_project = Project.find_or_create_by!(name: "Task Manager App") do |project|
  project.description = "Build and ship the task manager itself."
end

hiring_project = Project.find_or_create_by!(name: "Hiring") do |project|
  project.description = "Grow the team."
end

tasks = [
  {
    title: "Set up project repository",
    description: "Initialize Git repo, configure .gitignore, and push initial commit.",
    status: :completed,
    priority: :high,
    due_date: Date.today - 2,
    project: task_manager_project
  },
  {
    title: "Design database schema",
    description: "Define tables, relationships, and migrations for the task manager app.",
    status: :completed,
    priority: :high,
    due_date: Date.today - 1,
    project: task_manager_project
  },
  {
    title: "Build REST API endpoints",
    description: "Implement CRUD endpoints for tasks including search and filtering.",
    status: :in_progress,
    priority: :high,
    due_date: Date.today + 1,
    project: task_manager_project
  },
  {
    title: "Build React frontend",
    description: "Create task list, detail view, and create/edit form components.",
    status: :in_progress,
    priority: :medium,
    due_date: Date.today + 3,
    project: task_manager_project
  },
  {
    title: "Write RSpec tests",
    description: "Cover model validations, and API request specs for all endpoints.",
    status: :not_started,
    priority: :medium,
    due_date: Date.today + 5,
    project: task_manager_project
  },
  {
    title: "Containerize with Docker",
    description: "Write Dockerfiles for API and frontend, wire up docker-compose.",
    status: :not_started,
    priority: :low,
    due_date: Date.today + 7,
    project: task_manager_project
  },
  {
    title: "Hire Jeff",
    description: "Bring on an experienced and determined developer.",
    status: :not_started,
    priority: :high,
    due_date: Date.today + 7,
    project: hiring_project
  },
  {
    title: "Build amazing things",
    description: "Build amazing - Legendary applications with Reveal.",
    status: :not_started,
    priority: :high,
    due_date: Date.today + 7,
    project: hiring_project
  }
]

tasks.each { |attrs| Task.find_or_create_by(title: attrs[:title]).update!(attrs) }

puts "Seeded #{Project.count} projects and #{Task.count} tasks"
